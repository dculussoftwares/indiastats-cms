"""
Convert the 2022 UP assembly ECI spreadsheets into CSV and cross-check them.
No model calls, no DB access.

  10 Detailed Results             -> the data that goes into the results CSV
  11 AC wise electors             -> electors per seat
  12 AC wise voters               -> voters, rejected, NOTA, valid votes per seat
  13 AC wise candidate summary    -> contesting candidates per seat
   8 Constituency data summary    -> one sheet per seat: reservation, winner, runner-up
   5 Performance of parties       -> statewide seats and votes per party
   6 / 9 Electors, candidate data -> statewide totals

Run (from repo root):
  uv run --no-project --with python-calamine python data-scraper/eci_up/extract_2022.py up/2022 data-scraper/output/UP
"""

import csv
import hashlib
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

from python_calamine import CalamineWorkbook

YEAR = 2022
SEATS = 403
SEX = {"MALE": "M", "FEMALE": "F", "THIRD": "O", "THIRD GENDER": "O"}


def norm(text):
    return re.sub(r"[^A-Z0-9]", "", str(text).upper())


def integer(value):
    """Spreadsheet numbers arrive as floats. Anything non-integral or blank is an error."""
    if isinstance(value, bool) or not isinstance(value, (int, float)) or value != int(value):
        raise ValueError(f"expected a whole number, got {value!r}")
    return int(value)


def find_file(folder, number):
    matches = [p for p in Path(folder).glob("*.xlsx") if p.name.startswith(f"{number}-")]
    if len(matches) != 1:
        sys.exit(f"need exactly one file starting '{number}-' in {folder}, found {len(matches)}")
    return matches[0]


def sheet_rows(path, index=0):
    return CalamineWorkbook.from_path(str(path)).get_sheet_by_index(index).to_python(skip_empty_area=False)


def seat_rows(rows):
    """Rows whose first cell is an AC number."""
    return {integer(r[0]): r for r in rows if isinstance(r[0], float) and r[1] != ""}


def main(in_dir, out_dir):
    files = {n: find_file(in_dir, n) for n in (5, 6, 8, 9, 10, 11, 12, 13)}
    issues = []

    def check(ok, seat, code, detail=""):
        if not ok:
            issues.append((seat, code, detail))

    # 10: detailed results
    results, turnout, seat_info, grand, current = [], {}, {}, None, None
    for row_no, r in enumerate(sheet_rows(files[10]), start=1):
        if r[0] == "Uttar Pradesh":
            current = integer(r[1])
            m = re.match(r"^(\d+)\s+(.+?)\s*$", r[3])
            if not m:
                check(False, current, "unparsed_candidate", f"row {row_no}: {r[3]}")
                continue
            nota = r[7] == "NOTA"
            electors = integer(r[13])
            info = seat_info.setdefault(current, dict(ac_name=r[2].strip(), electors=electors))
            check(info["electors"] == electors, current, "electors_vary_within_seat", f"row {row_no}")
            results.append(dict(
                ac_no=current, report_position=int(m[1]), candidate_name=m[2],
                sex="" if nota else SEX.get(r[4], r[4]), age="" if nota else integer(r[5]),
                category="" if nota else {"GENERAL": "GEN"}.get(r[6], r[6]), party=r[7].strip(),
                symbol="" if nota else r[8], general_votes=integer(r[9]), postal_votes=integer(r[10]),
                total_votes=integer(r[11]), vote_pct=r[12], is_nota="yes" if nota else "", source_row=row_no))
        elif str(r[0]).startswith("TURN"):
            nums = [c for c in r[1:] if isinstance(c, float)]
            turnout[current] = (integer(nums[0]), integer(nums[1]), integer(nums[2]))
        elif str(r[0]).startswith("GRAND TOTAL"):
            nums = [c for c in r[1:] if isinstance(c, float)]
            grand = tuple(integer(n) for n in nums[:3])

    # 11, 12, 13
    electors_rows = seat_rows(sheet_rows(files[11]))
    voter_rows = seat_rows(sheet_rows(files[12]))
    contested, pending = {}, None
    for r in sheet_rows(files[13]):
        if isinstance(r[0], float):
            pending = integer(r[0])
        elif r[0] == "ALL":
            pending = None
        elif pending and "Total" in r[:3]:
            nums = [c for c in r if isinstance(c, float)]
            contested[pending] = integer(nums[15])  # filed, rejected, withdrawn, CONTESTING: 4 columns each
            pending = None

    # 8: one sheet per seat
    summaries = {}
    book = CalamineWorkbook.from_path(str(files[8]))
    for sheet_name in book.sheet_names:
        rows = book.get_sheet_by_name(sheet_name).to_python(skip_empty_area=False)
        head = next(c for r in rows[:4] for c in r if re.match(r"^\d+-.+\((GEN|SC|ST)\)\s*$", str(c)))
        m = re.match(r"^(\d+)-(.+?)\s*-?\s*\((GEN|SC|ST)\)\s*$", head)
        seat = int(m[1])

        def line(prefix):
            for r in rows:
                cells = [c for c in r if c != ""]
                if cells and str(cells[0]).strip().upper().startswith(prefix.upper()):
                    return [c for c in cells[1:] if isinstance(c, float)]
            raise ValueError(f"seat {seat}: row '{prefix}' not found")

        def result(label):
            for r in rows:
                if label in r:
                    cells = [c for c in r[r.index(label) + 1:] if c != ""]
                    return cells[0], cells[1], integer(cells[2])
            raise ValueError(f"seat {seat}: '{label}' not found")

        margin = next(integer([c for c in r if isinstance(c, float)][0]) for r in rows if "Margin" in r)
        summaries[seat] = dict(
            name=m[2].strip(), reservation=m[3], contested=integer(line("4. Contested")[-1]),
            electors=integer(line("4. Total")[-1]), voters=integer(line("5. Total")[-1]),
            valid=integer(line("7. Total Valid Votes")[-1]), nota=integer(line("9. VOTES POLLED FOR")[-1]),
            winner=result("Winner"), runner=result("Runner-Up"), margin=margin)

    expected = set(range(1, SEATS + 1))
    for label, got in (("detailed", seat_info), ("turnout", turnout), ("electors", electors_rows),
                       ("voters", voter_rows), ("contested", contested), ("summary", summaries)):
        check(set(got) == expected, 0, f"seat_set_{label}",
              f"missing {sorted(expected - set(got))} extra {sorted(set(got) - expected)}")

    by_seat = defaultdict(list)
    for r in results:
        by_seat[r["ac_no"]].append(r)

    constituencies, party_names, notes = [], defaultdict(set), {}
    for no in sorted(seat_info):
        if not all(no in d for d in (turnout, electors_rows, voter_rows, contested, summaries)):
            check(False, no, "cannot_cross_check")
            continue
        rows, info, s = by_seat[no], seat_info[no], summaries[no]
        people = [r for r in rows if not r["is_nota"]]
        nota = [r for r in rows if r["is_nota"]]
        for rank, r in enumerate(people, start=1):
            r["rank"] = rank

        # electors: All Electors M, F, third gender, total
        e = electors_rows[no]
        e_m, e_f, e_o, e_total = (integer(c) for c in e[9:13])
        # voters: see column order in the sheet header
        v = voter_rows[no]
        electors_12 = integer(v[5])
        v_m, v_f, v_o, v_postal, v_test, voted = (integer(c) for c in v[8:14])
        rejected_postal, rejected_evm, nota_12, valid = (integer(c) for c in v[16:20])

        check([r["report_position"] for r in rows] == list(range(1, len(rows) + 1)), no, "position_gap")
        check([r["total_votes"] for r in rows] == sorted((r["total_votes"] for r in rows), reverse=True),
              no, "vote_order")
        for r in rows:
            check(r["general_votes"] + r["postal_votes"] == r["total_votes"], no, "candidate_sum", r["candidate_name"])
            check(abs(100 * r["total_votes"] / turnout[no][2] - r["vote_pct"]) <= 0.0051, no, "vote_pct",
                  r["candidate_name"])
        sums = tuple(sum(r[k] for r in rows) for k in ("general_votes", "postal_votes", "total_votes"))
        check(sums == turnout[no], no, "turnout_row", f"rows {sums} report {turnout[no]}")
        dupes = [k for k, n in Counter((r["candidate_name"], r["party"], r["age"]) for r in people).items() if n > 1]
        check(not dupes, no, "possible_duplicate_candidate", str(dupes))
        check(len(people) == contested[no] == s["contested"], no, "candidate_count",
              f"detail {len(people)} file13 {contested[no]} file8 {s['contested']}")
        check(info["electors"] == e_total == electors_12 == s["electors"], no, "electors_mismatch",
              f"file10 {info['electors']} file11 {e_total} file12 {electors_12} file8 {s['electors']}")
        check(e_m + e_f + e_o == e_total, no, "electors_sum")
        check(v_m + v_f + v_o + v_postal + v_test == voted, no, "voters_sum")
        # a seat sheet (file 8) may leave test votes out of its voter total; file 12 and the
        # statewide table include them. Accept only an exact match, and say so.
        if v_test and voted - s["voters"] == v_test:
            notes[no] = f"file 8 voter total omits {v_test} test votes; votes_polled includes them (file 12)"
        else:
            check(voted == s["voters"], no, "voters_mismatch", f"file12 {voted} file8 {s['voters']}")
        check(voted <= e_total, no, "voted_over_electors")
        people_votes = sum(r["total_votes"] for r in people)
        check(people_votes == valid == s["valid"], no, "valid_votes",
              f"detail {people_votes} file12 {valid} file8 {s['valid']}")
        check(len(nota) == 1 and nota[0]["total_votes"] == nota_12 == s["nota"], no, "nota_mismatch",
              f"detail {[r['total_votes'] for r in nota]} file12 {nota_12} file8 {s['nota']}")
        check(voted - rejected_postal - rejected_evm - nota_12 == valid, no, "voted_minus_deductions",
              f"{voted} - {rejected_postal} - {rejected_evm} - {nota_12} != {valid}")
        for label, ref, r in (("winner", s["winner"], people[0]), ("runner_up", s["runner"], people[1])):
            party_full, name, votes = ref
            party_names[r["party"]].add(norm(party_full))
            check(votes == r["total_votes"], no, f"{label}_votes", f"{votes} vs {r['total_votes']}")
            check(norm(name) == norm(r["candidate_name"]), no, f"{label}_name",
                  f"detail '{r['candidate_name']}' summary '{name}'")
        check(s["margin"] == people[0]["total_votes"] - people[1]["total_votes"], no, "margin")
        for label, other in (("file8", s["name"]), ("file11", e[1]), ("file12", v[1])):
            check(norm(info["ac_name"]) == norm(other), no, "seat_name",
                  f"file10 '{info['ac_name']}' {label} '{other}'")

        constituencies.append(dict(
            ac_no=no, ac_name=info["ac_name"], reservation=s["reservation"], electors_male=e_m,
            electors_female=e_f, electors_other=e_o, electors_total=e_total, voters_evm_male=v_m,
            voters_evm_female=v_f, voters_evm_other=v_o, voters_postal=v_postal, test_votes=v_test,
            votes_polled=voted, rejected_postal=rejected_postal, rejected_evm=rejected_evm,
            nota_votes=nota_12, valid_votes=valid, contested=contested[no]))

    # the results file needs a record for every seat: report what is missing and stop
    unchecked = sorted(set(seat_info) - {c["ac_no"] for c in constituencies})
    if unchecked:
        for a, b, c in sorted(issues, key=lambda x: (x[0], x[1])):
            print(a, b, c)
        sys.exit(f"stopping, nothing written: seats {unchecked} are missing from one of the workbooks")

    # a party code must always map to the same full party name
    for code, names in party_names.items():
        check(len(names) == 1, 0, "party_code_ambiguous", f"{code}: {names}")
    full_to_code = defaultdict(set)
    for code, names in party_names.items():
        for n in names:
            full_to_code[n].add(code)
    for n, codes in full_to_code.items():
        check(len(codes) == 1, 0, "party_name_ambiguous", f"{n}: {codes}")

    # statewide totals
    people = [r for r in results if not r["is_nota"]]
    summary6 = {}
    section = ""
    for r in sheet_rows(files[6]):
        cells = [c for c in r if c != ""]
        if len(cells) < 2:
            continue
        label = str(cells[1])
        if isinstance(cells[0], float):
            section = label.split("\n")[0]
        if isinstance(cells[-1], float):
            summary6[(section, label.split("\n")[0])] = cells[-1]

    def stat(section_start, label_start):
        hits = [v for (s, l), v in summary6.items() if s.startswith(section_start) and l.startswith(label_start)]
        if len(hits) != 1:
            sys.exit(f"statewide row not unique: {section_start} / {label_start}: {hits}")
        return integer(hits[0])

    def total_of(key):
        return sum(c[key] for c in constituencies)

    contest_total = next(integer([c for c in r if isinstance(c, float)][-1])
                         for r in _after(sheet_rows(files[9]), "5. CONTESTING") if r[0:] and "d. Total" in map(str, r))
    reservation = Counter(c["reservation"] for c in constituencies)
    seat_type_row = next([c for c in r if isinstance(c, float)] for r in sheet_rows(files[6])
                         if "NO. OF CONSTITUENCIES" in r)

    statewide = [
        ("candidates", len(people), contest_total),
        ("electors_male", total_of("electors_male"), stat("ELECTORS(", "MALE")),
        ("electors_female", total_of("electors_female"), stat("ELECTORS(", "FEMALE")),
        ("electors_other", total_of("electors_other"), stat("ELECTORS(", "THIRD")),
        ("electors_total", total_of("electors_total"), stat("ELECTORS(", "TOTAL")),
        ("votes_polled", total_of("votes_polled"), stat("ELECTORS WHO VOTED", "TOTAL")),
        ("nota_votes", total_of("nota_votes"), integer(next(
            [c for c in r if isinstance(c, float)][-1] for r in sheet_rows(files[6])
            if any(str(c).startswith("NOTA VOTES") for c in r)))),
        ("valid_votes", sum(r["total_votes"] for r in people), integer(next(
            [c for c in r if isinstance(c, float)][-1] for r in sheet_rows(files[6])
            if any(str(c).startswith("VALID VOTES(") for c in r)))),
        ("gen_seats", reservation["GEN"], integer(seat_type_row[-4])),
        ("sc_seats", reservation["SC"], integer(seat_type_row[-3])),
        ("st_seats", reservation["ST"], integer(seat_type_row[-2])),
    ]
    for key, got, want in statewide:
        check(got == want, 0, f"statewide_{key}", f"extracted {got} report {want}")
    all_votes = tuple(sum(r[k] for r in results) for k in ("general_votes", "postal_votes", "total_votes"))
    check(grand == all_votes, 0, "grand_total_row", f"rows {all_votes} report {grand}")

    # 5: party performance (contested, won, votes)
    party_report = {}
    for r in sheet_rows(files[5]):
        cells = [c for c in r if c != ""]
        if len(cells) >= 6 and isinstance(cells[0], float) and isinstance(cells[1], str):
            code = cells[1]
            if code == "NOTA":
                continue
            party_report[code] = (integer(cells[2]), integer(cells[3]), integer(cells[5]))
    mine = {}
    for r in people:
        c, w, v = mine.get(r["party"], (0, 0, 0))
        mine[r["party"]] = (c + 1, w + (r.get("rank") == 1), v + r["total_votes"])
    for code in sorted(set(mine) | set(party_report)):
        check(mine.get(code) == party_report.get(code), 0, "party_totals",
              f"{code} (contested, won, votes): extracted {mine.get(code)} report {party_report.get(code)}")

    # output
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    flagged = {a for a, _, _ in issues}

    def status(no):
        if no in flagged:
            return "needs_review"
        return "passed_with_note" if no in notes else "passed_checks"

    def write(name, fields, records):
        with open(out / name, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
            w.writeheader()
            w.writerows(records)

    def sha(path):
        return hashlib.sha256(path.read_bytes()).hexdigest()

    seats = {c["ac_no"]: c for c in constituencies}
    detail_sha = sha(files[10])  # hashed once, not once per candidate row
    base = dict(state_code="UP", election_year=YEAR)
    write(f"results_{YEAR}.csv",
          ["state_code", "election_year", "ac_no", "ac_name", "reservation", "rank", "candidate_name", "sex", "age",
           "category", "party", "symbol", "general_votes", "postal_votes", "total_votes", "vote_pct", "is_nota",
           "report_position", "check_status", "source_file", "source_row", "source_sha256"],
          [{**base, **r, "ac_name": seats[r["ac_no"]]["ac_name"], "reservation": seats[r["ac_no"]]["reservation"],
            "check_status": status(r["ac_no"]), "source_file": files[10].name, "source_sha256": detail_sha}
           for r in results])
    write(f"constituencies_{YEAR}.csv",
          ["state_code", "election_year", "ac_no", "ac_name", "reservation", "electors_male", "electors_female",
           "electors_other", "electors_total", "voters_evm_male", "voters_evm_female", "voters_evm_other",
           "voters_postal", "test_votes", "votes_polled", "rejected_postal", "rejected_evm", "nota_votes",
           "valid_votes", "contested", "check_status", "note"],
          [{**base, **c, "check_status": status(c["ac_no"]), "note": notes.get(c["ac_no"], "")} for c in constituencies])
    write(f"issues_{YEAR}.csv", ["ac_no", "check", "detail"],
          [dict(ac_no=a, check=b, detail=c) for a, b, c in sorted(issues, key=lambda x: (x[0], x[1]))])
    write(f"sources_{YEAR}.csv", ["source_file", "sha256"],
          [dict(source_file=p.name, sha256=sha(p)) for p in files.values()])

    print(f"seats {len(constituencies)} | candidates {len(people)} | NOTA rows {len(results) - len(people)}")
    for key, got, want in statewide:
        print(f"  statewide {key:16} {got:>11} report {want:>11} {'OK' if got == want else 'DIFF'}")
    print(f"parties compared: {len(set(mine) | set(party_report))}")
    print("issues by check:", dict(Counter(code for _, code, _ in issues)))
    print("seats needing review:", len([s for s in flagged if s]), "| notes:", notes)
    print("winners by party:", Counter(r["party"] for r in people if r.get("rank") == 1).most_common())


def _after(rows, marker):
    for i, r in enumerate(rows):
        if any(str(c).startswith(marker) for c in r):
            return rows[i + 1:]
    sys.exit(f"marker not found: {marker}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
