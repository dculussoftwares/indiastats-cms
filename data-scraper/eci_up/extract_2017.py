"""
Convert the 2017 UP assembly ECI spreadsheets into CSV and cross-check them.
No model calls, no DB access.

Quirks of this release (all verified against the files):
  - no per-seat electors/voters workbooks; those come from the seat summary sheets
  - the seat summary workbook has fewer than 403 sheets; missing seats get blank voter figures
  - its totals are formulas with no saved value (and some point at the wrong column),
    so totals are calculated here from their parts
  - "valid votes" INCLUDES NOTA in the report; the CSV's valid_votes EXCLUDES it, as for 2022
  - no reliable reservation list, so it is taken from the checked 2022 output (same delimitation)
  - some names carry upper-cased HTML entities
  - the PDF edition of the seat summaries differs from the workbook in a few figures. A PDF
    value replaces a workbook value only when it agrees with Detailed Results and the workbook
    does not

Run (from repo root, after extract_2022.py):
  uv run --no-project --with python-calamine --with pdfplumber python data-scraper/eci_up/extract_2017.py up/2017 data-scraper/output/UP
"""

import csv
import hashlib
import html
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

import pdfplumber
from python_calamine import CalamineWorkbook

YEAR = 2017
SEATS = 403
FILES = {
    "detail": "Detailed Results.xlsx",
    "summary": "Constituency Data Summry.xlsx",
    "winners": "List of Successful Candidates.xlsx",
    "electors": "Electors Data Summary.xlsx",
    "candidates": "Candidate Data Summary.xlsx",
    "performance": "Performance of Poltical Parties.xlsx",
    "parties": "List Of Political Parties Participated.xlsx",
    "summary_pdf": "Constituency Data Summry.pdf",
}


def norm(text):
    return re.sub(r"[^A-Z0-9]", "", str(text).upper())


def party_key(name):
    return " ".join(str(name).upper().split())


def integer(value):
    if isinstance(value, bool) or not isinstance(value, (int, float)) or value != int(value):
        raise ValueError(f"expected a whole number, got {value!r}")
    return int(value)


def clean_name(text):
    """Decode entities such as '&QUOT;' or '&Amp;Quot;' (possibly double-encoded)."""
    text = str(text)
    previous = None
    while text != previous:
        previous = text
        text = re.sub(r"&(#?\w+);", lambda m: html.unescape(f"&{m[1].lower()};"), text)
    return text.strip()


def seat_name(text):
    """Drop reservation suffixes, written as '(SC)', '(S.C.)' or 'S.C'."""
    return re.sub(r"\s*\(?\b(S\.?\s?C|S\.?\s?T)\b\.?\)?\s*$", "", str(text).strip(), flags=re.I).strip()


def rows_of(path, sheet=0):
    return CalamineWorkbook.from_path(str(path)).get_sheet_by_index(sheet).to_python(skip_empty_area=False)


def parse_summary_sheet(rows):
    """One seat's sheet. Columns are fixed: D/F/H = men/women/others."""

    def find(label, section_start=0):
        for i in range(section_start, len(rows)):
            if any(str(c).strip().startswith(label) for c in rows[i][:2]):
                return i
        raise ValueError(f"row '{label}' not found")

    def genders(i):
        return tuple(integer(rows[i][col]) for col in (3, 5, 7))

    nom = [genders(find(label)) for label in ("Nomination Field", "Nomination Rejected", "Withdrawn")]
    electors_at = find("ELECTORS")
    voters_at = find("VOTERS")
    electors = [genders(find(label, electors_at)) for label in ("General", "OVERSEAS", "Service")]
    voted = [genders(find(label, voters_at)) for label in ("General", "OVERSEAS")]

    def result(label):
        r = rows[find(label, find("RESULT"))]
        return str(r[2]).strip(), clean_name(r[4]), integer(r[6])

    by_gender = [sum(part[g] for part in electors) for g in range(3)]
    postal = integer(rows[find("Postal", voters_at)][9])
    return dict(
        contested=sum(nom[0]) - sum(nom[1]) - sum(nom[2]),
        electors_male=by_gender[0], electors_female=by_gender[1], electors_other=by_gender[2],
        electors_from_summary=sum(by_gender),
        voters_evm_male=sum(v[0] for v in voted), voters_evm_female=sum(v[1] for v in voted),
        voters_evm_other=sum(v[2] for v in voted), voters_postal=postal,
        votes_polled=sum(sum(v) for v in voted) + postal,
        rejected_postal=integer(rows[find("Rejected Votes")][2]),
        not_retrieved=integer(rows[find("Votes Not Retrieved")][2]),
        winner=result("Winner"), runner=result("Runner-Up"),
        margin=integer(rows[find("Margin")][2]))


def parse_summary_pdf(path):
    """Electors and contesting candidates per seat from the PDF edition, plus its voter total."""
    seats = {}
    with pdfplumber.open(path) as pdf:
        for page_no, page in enumerate(pdf.pages, start=1):
            text = page.extract_text() or ""
            head = re.search(r"^CONSTITUENCY\s*:-?\s*(\d+)\s*-", text, re.M)

            def grab(pattern):
                m = re.search(pattern, text, re.S | re.M)
                if not head or not m:
                    raise ValueError(f"summary PDF page {page_no}: cannot find {pattern}")
                return [int(x) for x in m.groups()]

            male, female, other, total = grab(r"II\. ELECTORS.*?4\. TOTAL (\d+) (\d+) (\d+) (\d+)")
            seats[int(head[1])] = dict(
                page=page_no, electors_male=male, electors_female=female, electors_other=other,
                electors_from_summary=total, contested=grab(r"4\. CONTESTED (?:\d+ ){3}(\d+)")[0],
                votes_polled=grab(r"III\. VOTERS.*?4\. TOTAL (\d+)")[0])
    return seats


def main(in_dir, out_dir):
    files = {k: Path(in_dir) / v for k, v in FILES.items()}
    out = Path(out_dir)
    issues, warnings = [], []

    def check(ok, seat, code, detail=""):
        if not ok:
            issues.append((seat, code, detail))

    with open(out / "constituencies_2022.csv", encoding="utf-8") as f:
        reservation = {int(r["ac_no"]): r["reservation"] for r in csv.DictReader(f)}

    # detailed results: columns are fixed
    results, info = [], {}
    for row_no, r in enumerate(rows_of(files["detail"]), start=1):
        if not isinstance(r[0], float):
            continue
        seat, nota = integer(r[0]), str(r[6]).strip() == "NOTA"
        seat_info = dict(ac_name=str(r[1]).strip(), electors=integer(r[10]), total_with_nota=integer(r[11]))
        check(info.setdefault(seat, seat_info) == seat_info, seat, "seat_values_vary", f"row {row_no}")
        results.append(dict(
            ac_no=seat, candidate_name="NOTA" if nota else clean_name(r[2]), sex="" if nota else r[3],
            age="" if nota else integer(r[4]), category="" if nota else r[5], party=str(r[6]).strip(),
            general_votes=integer(r[7]), postal_votes=integer(r[8]), total_votes=integer(r[9]),
            vote_pct=round(r[12], 4), is_nota="yes" if nota else "", source_row=row_no))

    summaries = {}
    book = CalamineWorkbook.from_path(str(files["summary"]))
    for sheet in book.sheet_names:
        seat = int(re.match(r"\s*(\d+)", sheet)[1])
        rows = book.get_sheet_by_name(sheet).to_python(skip_empty_area=False)
        try:
            parsed = parse_summary_sheet(rows)
        except (ValueError, IndexError) as e:
            check(False, seat, "summary_unreadable", str(e))
            continue
        parsed.update(summary_sheet=sheet, summary_name=re.sub(r"\((SC|ST)\)", "", str(rows[1][1])).strip())
        check(seat not in summaries, seat, "duplicate_summary_sheet", sheet)
        summaries[seat] = parsed

    pdf_seats = parse_summary_pdf(files["summary_pdf"])
    check(set(pdf_seats) == set(summaries), 0, "pdf_seat_set",
          f"only in pdf {sorted(set(pdf_seats) - set(summaries))}, only in workbook {sorted(set(summaries) - set(pdf_seats))}")

    winners = {integer(r[0]): (clean_name(r[1]), str(r[3]).strip())
               for r in rows_of(files["winners"]) if isinstance(r[0], float)}

    expected = set(range(1, SEATS + 1))
    check(set(info) == expected, 0, "seat_set_detailed", f"missing {sorted(expected - set(info))}")
    missing_summary = sorted(expected - set(summaries))
    missing_winner = sorted(expected - set(winners))

    by_seat = defaultdict(list)
    for r in results:
        by_seat[r["ac_no"]].append(r)

    constituencies = []
    for no in sorted(info):
        rows, seat = by_seat[no], info[no]
        people = [r for r in rows if not r["is_nota"]]
        nota = [r for r in rows if r["is_nota"]]
        ordered = sorted(people, key=lambda r: -r["total_votes"])
        for rank, r in enumerate(ordered, start=1):
            r["rank"] = rank
        check([r["total_votes"] for r in rows] == sorted((r["total_votes"] for r in rows), reverse=True),
              no, "vote_order")
        # the report's percentage column leaves NOTA out of the denominator (even on the NOTA row)
        denominator = seat["total_with_nota"] - sum(r["total_votes"] for r in nota)
        for r in rows:
            check(r["general_votes"] + r["postal_votes"] == r["total_votes"], no, "candidate_sum", r["candidate_name"])
            check(abs(100 * r["total_votes"] / denominator - r["vote_pct"]) <= 0.01, no, "vote_pct",
                  r["candidate_name"])
        all_votes = sum(r["total_votes"] for r in rows)
        check(all_votes == seat["total_with_nota"], no, "seat_total", f"{all_votes} vs {seat['total_with_nota']}")
        check(len(nota) == 1, no, "nota_rows", str(len(nota)))
        check(all_votes <= seat["electors"], no, "votes_over_electors")
        dupes = [k for k, n in Counter((r["candidate_name"], r["party"], r["age"]) for r in people).items() if n > 1]
        check(not dupes, no, "possible_duplicate_candidate", str(dupes))

        first, second = ordered[0], ordered[1]
        if no not in winners and no in summaries:
            warnings.append((no, "no_winners_list_entry", "winner not checked against the winners list"))
        if no in winners:
            name, party = winners[no]
            check(party == first["party"], no, "winners_list_party", f"{party} vs {first['party']}")
            if norm(name) != norm(first["candidate_name"]):
                warnings.append((no, "winners_list_spelling", f"detail '{first['candidate_name']}' list '{name}'"))

        # category column vs reservation: a warning, it does not affect votes
        cats = Counter(r["category"] for r in people)
        res = reservation[no]
        if (res != "GEN" and set(cats) != {res}) or (res == "GEN" and set(cats) <= {"SC", "ST"}):
            warnings.append((no, "category_vs_reservation", f"seat {res}, candidate categories {dict(cats)}"))

        record = dict(ac_no=no, ac_name=seat_name(seat["ac_name"]), reservation=res, electors_total=seat["electors"],
                      nota_votes=nota[0]["total_votes"] if nota else "",
                      valid_votes=sum(r["total_votes"] for r in people), contested=len(people))
        s = summaries.get(no)
        if s:
            p = pdf_seats.get(no)
            if p:
                if s["electors_from_summary"] != seat["electors"] and p["electors_from_summary"] == seat["electors"]:
                    warnings.append((no, "electors_from_pdf", f"workbook summary {s['electors_from_summary']}, "
                                     f"PDF and Detailed Results {seat['electors']}; PDF breakdown used"))
                    s.update({k: p[k] for k in (
                        "electors_male", "electors_female", "electors_other", "electors_from_summary")})
                if s["contested"] != len(people) and p["contested"] == len(people):
                    warnings.append((no, "candidate_count_from_pdf", f"workbook summary {s['contested']}, "
                                     f"PDF and Detailed Results {len(people)}"))
                    s["contested"] = p["contested"]
                if p["votes_polled"] != s["votes_polled"]:
                    warnings.append((no, "pdf_voter_total_differs", f"PDF {p['votes_polled']}, workbook "
                                     f"{s['votes_polled']}; workbook kept, see polled_minus_deductions"))
            check(norm(seat_name(s["summary_name"])) == norm(seat_name(seat["ac_name"])), no, "seat_name",
                  f"detail '{seat['ac_name']}' summary '{s['summary_name']}'")
            check(s["contested"] == len(people), no, "candidate_count", f"detail {len(people)} summary {s['contested']}")
            check(s["electors_from_summary"] == seat["electors"], no, "electors_mismatch",
                  f"detail {seat['electors']} summary {s['electors_from_summary']}")
            derived = s["votes_polled"] - s["rejected_postal"] - s["not_retrieved"]
            check(derived == all_votes, no, "polled_minus_deductions",
                  f"{s['votes_polled']} - {s['rejected_postal']} - {s['not_retrieved']} = {derived}, detail {all_votes}")
            check(s["votes_polled"] <= seat["electors"], no, "polled_over_electors")
            for label, ref, r in (("winner", s["winner"], first), ("runner_up", s["runner"], second)):
                party, name, votes = ref
                check((party, votes) == (r["party"], r["total_votes"]), no, f"{label}_party_votes",
                      f"summary {ref} detail {(r['party'], r['total_votes'])}")
                if norm(name) != norm(r["candidate_name"]):
                    warnings.append((no, f"{label}_spelling", f"detail '{r['candidate_name']}' summary '{name}'"))
            check(s["margin"] == first["total_votes"] - second["total_votes"], no, "margin")
            record.update({k: s[k] for k in (
                "electors_male", "electors_female", "electors_other", "voters_evm_male", "voters_evm_female",
                "voters_evm_other", "voters_postal", "votes_polled", "rejected_postal", "not_retrieved")})
        constituencies.append(record)

    # statewide
    people = [r for r in results if not r["is_nota"]]
    nota_total = sum(r["total_votes"] for r in results if r["is_nota"])
    valid_with_nota = sum(r["total_votes"] for r in results)

    stats, section = {}, ""
    for r in rows_of(files["electors"]):
        cells = [c for c in r if c != ""]
        if len(cells) == 1:
            section = str(cells[0]).strip()
        elif cells and isinstance(cells[-1], float):
            stats[(section, str(cells[0]).strip())] = cells[-1]

    def stat(sec, label):
        return integer(stats[(sec, label)])

    def one(label):
        return integer(next(v for (_, l), v in stats.items() if l.startswith(label)))

    contest_sheet = CalamineWorkbook.from_path(str(files["candidates"])).get_sheet_by_name(
        "Contesting Candidates").to_python()
    contest_total = 0
    for r in contest_sheet:
        cells = [c for c in r if c != ""]
        if cells and str(cells[0]).strip() in ("Male", "Female", "Third Gender"):
            contest_total += sum(integer(c) for c in cells[1:4])

    statewide = [
        ("candidates", len(people), contest_total),
        ("electors_total", sum(c["electors_total"] for c in constituencies), stat("ELECTORS", "Total")),
        ("valid_incl_nota", valid_with_nota, one("VALID VOTES")),
    ]

    # Seats without a summary sheet can only be checked in aggregate, against statewide totals.
    have = [c for c in constituencies if c["ac_no"] in summaries]
    lack = [c for c in constituencies if c["ac_no"] not in summaries]

    def rest(total, key):
        return total - sum(c[key] for c in have)

    if lack:
        for key, label in (("electors_male", "Male"), ("electors_female", "Female"), ("electors_other", "Others")):
            warnings.append((0, "implied_for_missing_seats", f"{key} {rest(stat('ELECTORS', label), key)}"))
        gender_rest = sum(rest(stat("ELECTORS", label), key) for key, label in
                          (("electors_male", "Male"), ("electors_female", "Female"), ("electors_other", "Others")))
        statewide.append(("missing_seats_electors", sum(c["electors_total"] for c in lack), gender_rest))
        implied_valid = (rest(stat("ELECTORS WHO VOTED", "Total"), "votes_polled")
                         - rest(one("Votes"), "rejected_postal")
                         - rest(one("Votes not Ret"), "not_retrieved"))
        statewide.append(("missing_seats_valid", sum(c["valid_votes"] + c["nota_votes"] for c in lack), implied_valid))
    for key, got, want in statewide:
        check(got == want, 0, f"statewide_{key}", f"extracted {got} report {want}")

    # party performance (names) mapped to abbreviations via the party list
    code_of = {party_key(r[1]): str(r[2]).strip() for r in
               ([c for c in row if c != ""] for row in rows_of(files["parties"])) if len(r) >= 3}
    code_of.update({party_key("Independent"): "IND", party_key("None of the Above"): "NOTA"})
    report, unmapped = {}, []
    for row in rows_of(files["performance"]):
        cells = [c for c in row if c != ""]
        if len(cells) >= 6 and isinstance(cells[2], float):
            code = code_of.get(party_key(cells[1]))
            if code is None:
                unmapped.append(cells[1])
            elif code != "NOTA":
                check(code.upper() not in report, 0, "party_code_collision", code)
                report[code.upper()] = (integer(cells[2]), integer(cells[3]), integer(cells[5]))
    mine = {}
    for r in people:
        c, w, v = mine.get(r["party"].upper(), (0, 0, 0))
        mine[r["party"].upper()] = (c + 1, w + (r["rank"] == 1), v + r["total_votes"])
    check(not unmapped, 0, "party_name_unmapped", str(unmapped))
    for code in sorted(set(mine) | set(report)):
        check(mine.get(code) == report.get(code), 0, "party_totals",
              f"{code} (contested, won, votes): extracted {mine.get(code)} report {report.get(code)}")

    # output
    flagged = {a for a, _, _ in issues}
    warned = {a for a, _, _ in warnings}

    def status(no):
        if no in flagged:
            return "needs_review"
        if no not in summaries:
            return "partly_checked_no_summary"
        return "passed_with_note" if no in warned else "passed_checks"

    def note(no):
        return "; ".join(f"{b}: {c}" for a, b, c in warnings if a == no)

    def write(name, fields, records):
        with open(out / name, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
            w.writeheader()
            w.writerows(records)

    def sha(path):
        return hashlib.sha256(path.read_bytes()).hexdigest()

    seats = {c["ac_no"]: c for c in constituencies}
    detail_sha = sha(files["detail"])  # hashed once, not once per candidate row
    base = dict(state_code="UP", election_year=YEAR)
    write(f"results_{YEAR}.csv",
          ["state_code", "election_year", "ac_no", "ac_name", "reservation", "rank", "candidate_name", "sex", "age",
           "category", "party", "general_votes", "postal_votes", "total_votes", "vote_pct", "is_nota",
           "check_status", "source_file", "source_row", "source_sha256"],
          [{**base, **r, "ac_name": seats[r["ac_no"]]["ac_name"], "reservation": seats[r["ac_no"]]["reservation"],
            "check_status": status(r["ac_no"]), "source_file": files["detail"].name,
            "source_sha256": detail_sha} for r in results])
    write(f"constituencies_{YEAR}.csv",
          ["state_code", "election_year", "ac_no", "ac_name", "reservation", "reservation_source", "electors_male",
           "electors_female", "electors_other", "electors_total", "voters_evm_male", "voters_evm_female",
           "voters_evm_other", "voters_postal", "votes_polled", "rejected_postal", "not_retrieved", "nota_votes",
           "valid_votes", "contested", "check_status", "note"],
          [{**base, **c, "reservation_source": "2022 ECI report (same delimitation)",
            "check_status": status(c["ac_no"]), "note": note(c["ac_no"])} for c in constituencies])
    write(f"issues_{YEAR}.csv", ["ac_no", "severity", "check", "detail"],
          sorted([dict(ac_no=a, severity="failed", check=b, detail=c) for a, b, c in issues]
                 + [dict(ac_no=a, severity="warning", check=b, detail=c) for a, b, c in warnings]
                 + [dict(ac_no=n, severity="warning", check="no_seat_summary", detail="voter figures left blank")
                    for n in missing_summary], key=lambda x: (x["ac_no"], x["check"])))
    write(f"sources_{YEAR}.csv", ["source_file", "sha256"],
          [dict(source_file=p.name, sha256=sha(p)) for p in files.values()])

    print(f"seats {len(constituencies)} | candidates {len(people)} | NOTA rows {len(results) - len(people)} | NOTA votes {nota_total}")
    print(f"seat summaries {len(summaries)}, missing {missing_summary}")
    print(f"winners list {len(winners)}, missing {missing_winner}")
    for key, got, want in statewide:
        print(f"  statewide {key:24} {got:>11} report {want:>11} {'OK' if got == want else 'DIFF'}")
    print(f"parties compared: {len(set(mine) | set(report))}")
    print("failed checks:", dict(Counter(code for _, code, _ in issues)))
    print("warnings:", dict(Counter(code for _, code, _ in warnings)))
    print("seat status:", dict(Counter(status(n) for n in seats)))
    print("winners by party:", Counter(r["party"] for r in people if r["rank"] == 1).most_common())


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
