"""
Extract the 2002 UP assembly results from the ECI Statistical Report into CSV,
and check them against the report's other sections. No model calls, no DB access.

Differences from 2007: detailed results have no age, category or general/postal split;
each seat ends with an ELECTORS / VOTERS / VALID VOTES line; only the first detailed
page carries the section title. These are the pre-delimitation seats: ac_no does NOT
match 2012 or later.

Run (from repo root):
  uv run --no-project --with pdfplumber python data-scraper/eci_up/extract_2002.py up/2002/2002.pdf data-scraper/output/UP
"""

import csv
import hashlib
import re
import sys
from collections import Counter
from pathlib import Path

import pdfplumber

from extract_2007 import parse_winners
from extract_2012 import norm, split_reservation, winner_listed_as

YEAR = 2002
SEATS = 403

CANDIDATE = re.compile(r"^(\d+)\s*\.\s*(.+?)\s+([MFO])\s+(.+?)\s+(\d+)\s+(\d+\.\d+)\s*%$")
SEAT_HEADER = re.compile(r"^Constituency\s*:\s*(\d+)\s*\.\s*(.+)$")
SEAT_FOOTER = re.compile(
    r"^ELECTORS\s*:\s*(\d+)\s+VOTERS\s*:\s*(\d+)\s+POLL PERCENTAGE\s*:\s*([\d.]+)\s*%\s+VALID VOTES\s*:\s*(\d+)$")
PAGE_FURNITURE = re.compile(r"^(Election Commission|DETAILED RESULTS|No\.\s*CANDIDATE|rptDetailedResults|\d+$)", re.I)


def parse_detailed(pages, issues):
    seats, rows, seat, last = {}, [], None, None
    for page_no, text in pages:
        for line in (x.strip() for x in text.split("\n")):
            if not line or PAGE_FURNITURE.match(line):
                continue
            if m := SEAT_HEADER.match(line):
                name, reservation = split_reservation(m[2])
                seat, last = int(m[1]), None
                if seat in seats:
                    issues.append((seat, "duplicate_seat_header", f"page {page_no}"))
                seats[seat] = dict(ac_no=seat, ac_name=name, reservation=reservation, footer=None,
                                   detail_page=page_no)
            elif m := CANDIDATE.match(line):
                last = dict(ac_no=seat, rank=int(m[1]), candidate_name=m[2], sex=m[3], party=m[4],
                            total_votes=int(m[5]), vote_pct=m[6], source_page=page_no, name_wrapped="")
                rows.append(last)
            elif m := SEAT_FOOTER.match(line):
                seats[seat]["footer"] = dict(electors=int(m[1]), voters=int(m[2]), poll_pct=float(m[3]),
                                             valid=int(m[4]))
                last = None
            elif last is not None and not re.search(r"\d", line):
                last["candidate_name"] += " " + line  # long names wrap onto the following line
                last["name_wrapped"] = "yes"
            else:
                issues.append((seat, "unparsed_line", f"page {page_no}: {line}"))
    return seats, rows


def parse_summaries(pages, issues):
    out = {}
    for page_no, text in pages:
        # the heading has overlapping text ("FCieOldN7:STITUENCY"), so anchor on its tail
        head = re.search(r"STITUENCY\s*:\s*(\d+)\s*-\s*(.+)$", text, re.M)
        if not head:
            continue
        seat = int(head[1])

        def grab(pattern, label):
            m = re.search(pattern, text, re.S | re.M)
            if not m:
                issues.append((seat, "summary_field_missing", f"{label}, page {page_no}"))
                return None
            return m.groups()

        def numbers(pattern, label, count):
            g = grab(pattern, label)
            return [int(x) for x in g] if g else [None] * count

        def result(label):
            g = grab(rf"^{label} : ([^\n]+?) (\d+)[ \t]*$(?:\n(?!Runner|MARGIN)([^\d\n]+)$)?", label)
            return (f"{g[0]} {g[2]}" if g[2] else g[0], int(g[1])) if g else None

        electors = numbers(r"II\. ELECTORS.*?3\.\s*TOTAL (\d+) (\d+) (\d+)", "electors", 3)
        voted = numbers(r"III\. ELECTORS WHO VOTED.*?3\.\s*TOTAL (\d+) (\d+) (\d+)", "voters", 3)
        name, reservation = split_reservation(head[2])
        out[seat] = dict(
            summary_page=page_no, summary_name=name, summary_reservation=reservation,
            contested=numbers(r"4\.\s*CONTESTED(?: \d+){2} (\d+)", "contested", 1)[0],
            electors_male=electors[0], electors_female=electors[1], electors_total=electors[2],
            voters_male=voted[0], voters_female=voted[1], voters_total=voted[2],
            voters_postal=numbers(r"III\. ELECTORS WHO VOTED.*?2\.\s*POSTAL(?: \d+){2} (\d+)", "postal", 1)[0],
            votes_polled=numbers(r"1\.\s*POLLED (\d+)", "polled", 1)[0],
            valid_votes=numbers(r"2\.\s*VALID (\d+)", "valid", 1)[0],
            rejected=numbers(r"3\.\s*REJECTED (\d+)", "rejected", 1)[0],
            not_retrieved=numbers(r"4\.\s*VOTES NOT RETR\w+ (\d+)", "not retrieved", 1)[0],
            winner=result("Winner"), runner=result("Runner up"),
            margin=numbers(r"^MARGIN : (\d+)", "margin", 1)[0])
    return out


def main(pdf_path, out_dir):
    with pdfplumber.open(pdf_path) as pdf:
        texts = [(i + 1, p.extract_text() or "") for i, p in enumerate(pdf.pages)]
    sha = hashlib.sha256(Path(pdf_path).read_bytes()).hexdigest()

    def titled(title):
        return [(n, t) for n, t in texts if title in "\n".join(t.split("\n")[:3]).upper()]

    issues, notes = [], {}
    start = titled("DETAILED RESULTS")[0][0]
    detail_pages = [(n, t) for n, t in texts[start - 1:] if "rptDetailedResults" in t]
    seats, rows = parse_detailed(detail_pages, issues)
    summaries = parse_summaries(titled("CONSTITUENCY DATA - SUMMARY"), issues)
    first = titled("LIST OF SUCCESSFUL CANDIDATES")[0][0]
    after = titled("PERFORMANCE OF POLITICAL PARTIES")[0][0]
    winners = parse_winners(texts[first - 1: after - 1])

    def check(ok, seat, code, detail=""):
        if not ok:
            issues.append((seat, code, detail))

    expected = set(range(1, SEATS + 1))
    for label, got in (("detailed", seats), ("summary", summaries), ("winners", winners)):
        check(set(got) == expected, 0, f"seat_set_{label}",
              f"missing {sorted(expected - set(got))} extra {sorted(set(got) - expected, key=str)}")

    by_seat = {}
    for r in rows:
        by_seat.setdefault(r["ac_no"], []).append(r)

    for no, s in sorted(seats.items()):
        c, m, w, f = by_seat.get(no, []), summaries.get(no), winners.get(no), s["footer"]
        if not w:
            check(False, no, "no_winners_list_entry")
        if not m or any(v is None for v in m.values()) or len(c) < 2:
            check(False, no, "cannot_cross_check")
            continue
        # these need no seat footer, so they run even where the candidate list is cut short
        for label, (text, votes), r in (("winner", m["winner"], c[0]), ("runner_up", m["runner"], c[1])):
            check(votes == r["total_votes"] and text.startswith(r["party"] + " "), no, f"{label}_party_votes",
                  f"summary '{text}' {votes}, detail {r['party']} {r['total_votes']}")
            check(norm(text[len(r["party"]):]) == norm(r["candidate_name"]), no, f"{label}_name",
                  f"detail '{r['candidate_name']}' summary '{text}'")
        check(m["margin"] == c[0]["total_votes"] - c[1]["total_votes"], no, "margin")
        if w:
            check(w["party"] == c[0]["party"], no, "winners_list_party", f"{w['party']} vs {c[0]['party']}")
            check(winner_listed_as(w["text"], s, c[0]["candidate_name"]), no, "winners_list_name",
                  f"detail '{c[0]['candidate_name']}' list '{w['text']}'")
        if not f:
            check(False, no, "cannot_cross_check")
            continue
        total = sum(r["total_votes"] for r in c)
        # tied candidates are sometimes printed with their rank numbers swapped (9 after 10)
        ordered = sorted(c, key=lambda r: r["rank"])
        check([r["rank"] for r in ordered] == list(range(1, len(c) + 1))
              and [r["total_votes"] for r in ordered] == sorted((r["total_votes"] for r in c), reverse=True),
              no, "rank_gap")
        check([r["total_votes"] for r in c] == sorted((r["total_votes"] for r in c), reverse=True), no, "rank_order")
        dupes = [k for k, v in Counter((r["candidate_name"], r["party"], r["sex"]) for r in c).items() if v > 1]
        # without ages, two people can look alike; identical votes too would suggest a repeated row
        exact = [k for k, v in Counter((r["candidate_name"], r["party"], r["total_votes"]) for r in c).items() if v > 1]
        check(not exact, no, "possible_duplicate_candidate", str(exact))
        if dupes and not exact:
            notes[no] = f"same name, party and sex with different votes, check by hand: {dupes}"
        check(len(c) == m["contested"], no, "candidate_count", f"{len(c)} vs {m['contested']}")
        check(total == f["valid"], no, "valid_votes_footer", f"candidates {total} footer {f['valid']}")
        check(total == m["valid_votes"], no, "valid_votes_summary", f"candidates {total} summary {m['valid_votes']}")
        for r in c:
            check(abs(100 * r["total_votes"] / f["valid"] - float(r["vote_pct"])) <= 0.0051, no, "vote_pct",
                  r["candidate_name"])
        check(f["electors"] == m["electors_total"], no, "electors_mismatch",
              f"footer {f['electors']} summary {m['electors_total']}")
        check(f["voters"] == m["voters_total"] == m["votes_polled"], no, "voters_mismatch",
              f"footer {f['voters']} voted {m['voters_total']} polled {m['votes_polled']}")
        check(m["electors_male"] + m["electors_female"] == m["electors_total"], no, "electors_sum")
        check(m["voters_male"] + m["voters_female"] == m["voters_total"], no, "voters_sum")
        check(m["votes_polled"] - m["rejected"] - m["not_retrieved"] == m["valid_votes"], no,
              "polled_minus_deductions",
              f"{m['votes_polled']} - {m['rejected']} - {m['not_retrieved']} != {m['valid_votes']}")
        check(m["votes_polled"] <= m["electors_total"], no, "polled_over_electors")
        check(norm(s["ac_name"]) == norm(m["summary_name"]), no, "seat_name",
              f"detail '{s['ac_name']}' summary '{m['summary_name']}'")
        check(s["reservation"] == m["summary_reservation"], no, "reservation")

    printed = {int(m[1]): int(m[2]) for _, t in detail_pages
               if (m := re.search(r"rptDetailedResults - Page (\d+) of (\d+)", t))}
    absent = sorted(set(range(1, max(printed.values()) + 1)) - set(printed))
    check(not absent, 0, "detail_pages_missing", f"printed page numbers absent from the PDF: {absent}")

    ct = titled("CANDIDATES DATA SUMMARY")[0][1]
    et = titled("ELECTORS DATA SUMMARY")[0][1]

    def total_of(text, pattern):
        return int(re.search(pattern, text, re.S)[1])

    row4 = r"(?: \d+){3} (\d+)"

    def agg(key):
        return sum(v[key] or 0 for v in summaries.values())

    statewide = [
        ("candidates", len(rows), total_of(ct, r"5\. CONTESTING CANDIDATES.*?c\. Total" + row4)),
        ("electors_male", agg("electors_male"), total_of(et, r"a\. Men" + row4)),
        ("electors_female", agg("electors_female"), total_of(et, r"b\. Women" + row4)),
        ("electors_total", agg("electors_total"), total_of(et, r"c\. Total" + row4)),
        ("votes_polled", agg("votes_polled"), total_of(et, r"3\. ELECTORS WHO VOTED.*?c\. Total" + row4)),
        ("valid_votes", sum(r["total_votes"] for r in rows), total_of(et, r"5\. VALID VOTES" + row4)),
        ("sc_seats", sum(s["reservation"] == "SC" for s in seats.values()),
         total_of(et, r"NO\. OF CONSTITUENCIES \d+ (\d+) \d+ \d+")),
    ]
    for key, got, want in statewide:
        check(got == want, 0, f"statewide_{key}", f"extracted {got} report {want}")

    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    flagged = {a for a, _, _ in issues}

    # a seat with no closing line means the report stops partway through its candidate list
    incomplete = {no for no, s in seats.items() if not s["footer"]}
    for no in incomplete:
        expected_count = summaries.get(no, {}).get("contested")
        notes[no] = (f"detailed results incomplete: {len(by_seat.get(no, []))} of "
                     f"{expected_count if expected_count is not None else 'an unknown number of'} "
                     "candidates present in this PDF")

    def status(no):
        if no in incomplete:
            return "incomplete_source"
        if no in flagged:
            return "needs_review"
        return "passed_with_note" if no in notes else "passed_checks"

    def write(name, fields, records):
        with open(out / name, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=fields, extrasaction="ignore")
            w.writeheader()
            w.writerows(records)

    base = dict(state_code="UP", election_year=YEAR, source_file=Path(pdf_path).name, source_sha256=sha)
    write(f"results_{YEAR}.csv",
          ["state_code", "election_year", "ac_no", "ac_name", "reservation", "rank", "candidate_name", "sex", "party",
           "total_votes", "vote_pct", "name_wrapped", "check_status", "source_file", "source_page", "source_sha256"],
          [{**base, **r, "ac_name": seats[r["ac_no"]]["ac_name"], "reservation": seats[r["ac_no"]]["reservation"],
            "check_status": status(r["ac_no"])} for r in rows])
    write(f"constituencies_{YEAR}.csv",
          ["state_code", "election_year", "ac_no", "ac_name", "reservation", "electors_male", "electors_female",
           "electors_total", "voters_male", "voters_female", "voters_postal", "votes_polled", "rejected",
           "not_retrieved", "valid_votes", "contested", "check_status", "note", "source_file", "detail_page", "summary_page",
           "source_sha256"],
          [{**base, **s, **summaries.get(no, {}), "check_status": status(no), "note": notes.get(no, "")} for no, s in sorted(seats.items())])
    write(f"issues_{YEAR}.csv", ["ac_no", "check", "detail"],
          [dict(ac_no=a, check=b, detail=c) for a, b, c in sorted(issues, key=lambda x: (x[0] or 0, x[1]))])

    print(f"detail pages {len(detail_pages)} | seats {len(seats)} | candidate rows {len(rows)} | wrapped names {sum(bool(r['name_wrapped']) for r in rows)}")
    for key, got, want in statewide:
        print(f"  statewide {key:16} {got:>11} report {want:>11} {'OK' if got == want else 'DIFF'}")
    print("issues by check:", dict(Counter(code for _, code, _ in issues)))
    print("seats needing review:", sorted(s for s in flagged if s), "| notes:", sorted(notes))
    last, listed = summaries.get(SEATS, {}), by_seat.get(SEATS, [])
    if last.get("contested") is not None and last.get("valid_votes") is not None:
        print(f"seat {SEATS} shortfall: {last['contested'] - len(listed)} candidates, "
              f"{last['valid_votes'] - sum(r['total_votes'] for r in listed)} votes")
    for key in ("rejected", "not_retrieved"):
        values = [x[key] for x in summaries.values()]
        known = [x for x in values if x is not None]
        print(f"sum {key}", sum(known), "" if len(known) == len(values) else f"(partial: {len(values) - len(known)} unknown)")
    print("winners by party:", Counter(r["party"] for r in rows if r["rank"] == 1).most_common())


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
