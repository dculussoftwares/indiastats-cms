"""
Extract the 2007 UP assembly results from the ECI Statistical Report into CSV,
and check them against the report's other sections. No model calls, no DB access.

Differences from 2012: detailed results carry no electors or vote percentages, so
electors come from the summary pages, and seat names are compared across sections.
These are the pre-delimitation seats: ac_no does NOT match 2012 or later.

Run (from repo root):
  python data-scraper/eci_up/extract_2007.py <report.pdf> data-scraper/output/UP
"""

import csv
import hashlib
import re
import sys
from collections import Counter
from pathlib import Path

import pdfplumber

from extract_2012 import norm, split_reservation, winner_listed_as

YEAR = 2007
SEATS = 403

CANDIDATE = re.compile(
    r"^(\d+)\s*\.\s*(.+?)\s+([MFO])\s+(\d+)\s+(GEN|SC|ST)\s+(.+?)\s+(\d+)\s+(\d+)\s+(\d+)$"
)
SEAT_HEADER = re.compile(r"^(\d+)\s*\.\s*(\D+)$")
SEAT_TOTAL = re.compile(r"^TOTAL:\s*(\d+)\s+(\d+)\s+(\d+)$")
GRAND_TOTAL = re.compile(r"^GRAND TOTAL\s*:\s*(\d+)\s+(\d+)\s+(\d+)$", re.I)
PAGE_FURNITURE = re.compile(r"^(Election Commission|DETAILED RESULTS|VALID VOTES POLLED|No\.\s*CANDIDATE|\d+$)", re.I)


def parse_detailed(pages, issues):
    seats, rows, seat, last, grand = {}, [], None, None, None
    for page_no, text in pages:
        for line in (x.strip() for x in text.split("\n")):
            if not line or PAGE_FURNITURE.match(line):
                continue
            if m := CANDIDATE.match(line):
                last = dict(ac_no=seat, rank=int(m[1]), candidate_name=m[2], sex=m[3], age=int(m[4]),
                            category=m[5], party=m[6], general_votes=int(m[7]), postal_votes=int(m[8]),
                            total_votes=int(m[9]), source_page=page_no, name_wrapped="")
                rows.append(last)
            elif m := GRAND_TOTAL.match(line):
                grand, last = (int(m[1]), int(m[2]), int(m[3])), None
            elif m := SEAT_TOTAL.match(line):
                seats[seat]["turnout"] = (int(m[1]), int(m[2]), int(m[3]))
                last = None
            elif m := SEAT_HEADER.match(line):
                name, reservation = split_reservation(m[2])
                seat, last = int(m[1]), None
                if seat in seats:
                    issues.append((seat, "duplicate_seat_header", f"page {page_no}"))
                seats[seat] = dict(ac_no=seat, ac_name=name, reservation=reservation, turnout=None,
                                   detail_page=page_no)
            elif last is not None and re.fullmatch(r"[^\d]+", line):
                rest = line
                # a long party code such as "CPI(ML)(L)" can wrap too: its tail ends this line
                if last["party"].count("(") > last["party"].count(")"):
                    *head, tail = rest.split()
                    if tail.endswith(")"):
                        last["party"] += tail
                        rest = " ".join(head)
                if rest:
                    last["candidate_name"] += " " + rest  # long names wrap onto the following line
                    last["name_wrapped"] = "yes"
            else:
                issues.append((seat, "unparsed_line", f"page {page_no}: {line}"))
    return seats, rows, grand


def parse_summaries(pages, issues):
    out = {}
    for page_no, text in pages:
        head = re.search(r"^CONSTITUENCY\s*:?\s*(\d+)\s*-\s*(.+)$", text, re.M)
        if not head:
            continue
        seat = int(head[1])

        def grab(pattern, label):
            m = re.search(pattern, text, re.S | re.M)
            if not m:
                issues.append((seat, "summary_field_missing", f"{label}, page {page_no}"))
                return None
            return m.groups()

        def one(pattern, label):
            g = grab(pattern, label)
            return int(g[0]) if g else None

        electors = grab(r"II\. ELECTORS.*?3\. TOTAL (\d+) (\d+) (\d+)", "electors")
        def result(label):
            # a long name can wrap onto the line after the votes
            g = grab(rf"^{label} ([^\n]+?) (\d+)[ \t]*$(?:\n(?!RUNNER-UP|MARGIN)([^\d\n]+)$)?", label.lower())
            return (f"{g[0]} {g[2]}" if g[2] else g[0], g[1]) if g else None

        winner = result("WINNER")
        runner = result("RUNNER-UP")
        out[seat] = dict(
            summary_page=page_no,
            summary_name=split_reservation(head[2])[0],
            summary_reservation=split_reservation(head[2])[1],
            contested=one(r"4\. CONTESTED(?: \d+){2} (\d+)", "contested"),
            electors_male=int(electors[0]) if electors else None,
            electors_female=int(electors[1]) if electors else None,
            electors_total=int(electors[2]) if electors else None,
            voters_evm=one(r"III\. VOTERS.*?1\. GENERAL(?: \d+)*? (\d+)\s*$", "voters general"),
            voters_proxy=one(r"2\. PROXY\D*?(\d+)\s*$", "voters proxy"),
            voters_postal=one(r"3\. POSTAL (\d+)", "voters postal"),
            votes_polled=one(r"III\. VOTERS.*?4\. TOTAL (\d+)", "voters total"),
            rejected_postal=one(r"REJECTED VOTES \(POSTAL\) (\d+)", "rejected"),
            not_retrieved=one(r"VOTES NOT RETR\w+ FROM EVM (\d+)", "not retrieved"),
            valid_votes=one(r"TOTAL VALID VOTES POLLED (\d+)", "valid"),
            winner=winner, runner=runner,
            margin=one(r"^MARGIN (\d+)", "margin"),
        )
    return out


def parse_winners(pages):
    out, last = {}, None
    for _, text in pages:
        for line in (x.strip() for x in text.split("\n")):
            if m := re.match(r"^(\d+)\s*\.\s*(.+?)\s+([MFO])\s+(\S.*)$", line):
                last = out[int(m[1])] = dict(party=m[4], text=m[2])
            elif re.match(r"^(Election Commission|LIST OF|CONSTITUENCY|rptList|\d+$)", line, re.I):
                last = None
            elif last is not None:
                last["text"] += " " + line
    return out


def main(pdf_path, out_dir):
    with pdfplumber.open(pdf_path) as pdf:
        texts = [(i + 1, p.extract_text() or "") for i, p in enumerate(pdf.pages)]
    sha = hashlib.sha256(Path(pdf_path).read_bytes()).hexdigest()

    def section(title):
        return [(n, t) for n, t in texts if title in "\n".join(t.split("\n")[:3]).upper()]

    issues, notes = [], {}
    seats, rows, grand = parse_detailed(section("DETAILED RESULTS"), issues)
    summaries = parse_summaries(section("CONSTITUENCY DATA - SUMMARY"), issues)
    first = section("LIST OF SUCCESSFUL CANDIDATES")[0][0]
    after = section("PERFORMANCE OF POLITICAL PARTIES")[0][0]
    winners = parse_winners(texts[first - 1 : after - 1])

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
        c, m, w = by_seat.get(no, []), summaries.get(no), winners.get(no)
        for r in c:
            check(r["general_votes"] + r["postal_votes"] == r["total_votes"], no, "candidate_sum", r["candidate_name"])
        check([r["rank"] for r in c] == list(range(1, len(c) + 1)), no, "rank_gap")
        check([r["total_votes"] for r in c] == sorted((r["total_votes"] for r in c), reverse=True), no, "rank_order")
        sums = tuple(sum(r[k] for r in c) for k in ("general_votes", "postal_votes", "total_votes"))
        check(sums == s["turnout"], no, "seat_total_line", f"candidates {sums} report {s['turnout']}")
        dupes = [k for k, v in Counter((r["candidate_name"], r["party"], r["age"]) for r in c).items() if v > 1]
        check(not dupes, no, "possible_duplicate_candidate", str(dupes))
        if not w:
            check(False, no, "no_winners_list_entry")
        if not m or any(v is None for v in m.values()) or len(c) < 2:
            check(False, no, "cannot_cross_check")
            continue
        check(norm(s["ac_name"]) == norm(m["summary_name"]), no, "seat_name",
              f"detail '{s['ac_name']}' summary '{m['summary_name']}'")
        check(s["reservation"] == m["summary_reservation"], no, "reservation",
              f"detail {s['reservation']} summary {m['summary_reservation']}")
        # same report defect as 2012: some summary totals subtract proxy votes
        proxy, gap = m["voters_proxy"], sums[2] - m["valid_votes"]
        proxy_gap = bool(proxy) and gap == proxy and m["voters_evm"] + m["voters_postal"] - m["votes_polled"] == proxy
        m["summary_votes_polled"], m["summary_valid_votes"] = m["votes_polled"], m["valid_votes"]
        if proxy_gap:
            m["votes_polled"] += proxy
            m["valid_votes"] += proxy
            notes[no] = f"summary page omits {proxy} proxy votes; totals corrected"
        valid = m["valid_votes"]
        check(len(c) == m["contested"], no, "candidate_count", f"{len(c)} vs {m['contested']}")
        check(sums[2] == valid, no, "valid_votes", f"{sums[2]} vs {valid}")
        check(m["electors_male"] + m["electors_female"] == m["electors_total"], no, "electors_sum")
        check(m["voters_evm"] + m["voters_postal"] == m["votes_polled"], no, "voters_sum",
              f"{m['voters_evm']} + {m['voters_postal']} != {m['votes_polled']} (proxy {proxy})")
        check(m["votes_polled"] - m["rejected_postal"] - m["not_retrieved"] == valid, no, "polled_minus_rejected",
              f"{m['votes_polled']} - {m['rejected_postal']} - {m['not_retrieved']} != {valid}")
        check(m["votes_polled"] <= m["electors_total"], no, "polled_over_electors")
        for label, ref, r in (("winner", m["winner"], c[0]), ("runner_up", m["runner"], c[1])):
            text, votes = ref  # "PARTY NAME"; party codes may contain spaces
            check(int(votes) == r["total_votes"] and text.startswith(r["party"] + " "), no,
                  f"{label}_party_votes", str(ref))
            check(norm(text[len(r["party"]):]) == norm(r["candidate_name"]), no, f"{label}_name",
                  f"detail '{r['candidate_name']}' summary '{text}'")
        check(m["margin"] == c[0]["total_votes"] - c[1]["total_votes"], no, "margin")
        if w:
            check(w["party"] == c[0]["party"], no, "winners_list_party", f"{w['party']} vs {c[0]['party']}")
            check(winner_listed_as(w["text"], s, c[0]["candidate_name"]), no, "winners_list_name",
                  f"detail '{c[0]['candidate_name']}' list '{w['text']}'")

    all_votes = tuple(sum(r[k] for r in rows) for k in ("general_votes", "postal_votes", "total_votes"))
    if grand is not None:
        check(grand == all_votes, 0, "grand_total_line", f"candidates {all_votes} report {grand}")

    ct = next(t for _, t in section("CANDIDATES DATA SUMMARY"))
    et = next(t for _, t in section("ELECTORS DATA SUMMARY"))

    def total(text, pattern):
        return int(re.search(pattern, text, re.S)[1])

    row4 = r"(?: \d+){3} (\d+)"
    vals = list(summaries.values())

    def agg(key):
        return sum(v[key] or 0 for v in vals)

    statewide = [
        ("candidates", len(rows), total(ct, r"5\. CONTESTING CANDIDATES.*?c\. Total" + row4)),
        ("electors_male", agg("electors_male"), total(et, r"a\. MALE" + row4)),
        ("electors_female", agg("electors_female"), total(et, r"b\. FEMAL" + row4)),
        ("electors_total", agg("electors_total"), total(et, r"c\. TOTAL" + row4)),
        ("votes_polled", agg("votes_polled"), total(et, r"3\. ELECTORS WHO VOTED.*?c\. TOTAL" + row4)),
        ("valid_votes", all_votes[2], total(et, r"5\. VALID VOTES" + row4)),
        ("sc_seats", sum(s["reservation"] == "SC" for s in seats.values()),
         total(et, r"NO\. OF CONSTITUENCIES \d+ (\d+) \d+ \d+")),
    ]
    for key, got, want in statewide:
        check(got == want, 0, f"statewide_{key}", f"extracted {got} report {want}")

    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    flagged = {a for a, _, _ in issues}

    def status(no):
        if no in flagged:
            return "needs_review"
        return "passed_proxy_corrected" if no in notes else "passed_checks"

    def write(name, fields, records):
        with open(out / name, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
            w.writeheader()
            w.writerows(records)

    base = dict(state_code="UP", election_year=YEAR, source_file=Path(pdf_path).name, source_sha256=sha)
    write(f"results_{YEAR}.csv",
          ["state_code", "election_year", "ac_no", "ac_name", "reservation", "rank", "candidate_name", "sex", "age",
           "category", "party", "general_votes", "postal_votes", "total_votes", "name_wrapped",
           "check_status", "source_file", "source_page", "source_sha256"],
          [{**base, **r, "ac_name": seats[r["ac_no"]]["ac_name"], "reservation": seats[r["ac_no"]]["reservation"],
            "check_status": status(r["ac_no"])} for r in rows])
    write(f"constituencies_{YEAR}.csv",
          ["state_code", "election_year", "ac_no", "ac_name", "reservation", "electors_male", "electors_female",
           "electors_total", "voters_evm", "voters_postal", "voters_proxy", "votes_polled", "rejected_postal",
           "not_retrieved", "valid_votes", "summary_votes_polled", "summary_valid_votes", "contested",
           "check_status", "note", "source_file", "detail_page", "summary_page", "source_sha256"],
          [{**base, **s, **summaries.get(no, {}), "check_status": status(no), "note": notes.get(no, "")}
           for no, s in sorted(seats.items())])
    write(f"issues_{YEAR}.csv", ["ac_no", "check", "detail"],
          [dict(ac_no=a, check=b, detail=c) for a, b, c in sorted(issues, key=lambda x: (x[0] or 0, x[1]))])

    print(f"seats {len(seats)} | candidate rows {len(rows)} | wrapped names {sum(bool(r['name_wrapped']) for r in rows)} | grand total line {'found' if grand else 'not found'}")
    for key, got, want in statewide:
        print(f"  statewide {key:16} {got:>11} report {want:>11} {'OK' if got == want else 'DIFF'}")
    print("issues by check:", dict(Counter(code for _, code, _ in issues)))
    print("seats needing review:", len([s for s in flagged if s]), "| proxy-corrected:", len(notes))
    print("winners by party:", Counter(r["party"] for r in rows if r["rank"] == 1).most_common())


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
