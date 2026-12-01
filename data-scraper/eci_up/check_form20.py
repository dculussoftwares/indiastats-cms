"""
Compare UP CEO Form 20 spreadsheets (polling-station results, published as provisional)
with the extracted ECI results. Writes two reports and adds form20_* flag columns to the 2017 and 2007 CSVs. It never changes
an ECI value. Re-run it after re-running an extractor, which drops the flag columns.

Each seat's file has its own layout, so a candidate counts as confirmed when a vote
figure equal to the ECI one is found in a single total row, or in this script's own sum
of the polling-station rows. Matching is by value (each form figure used once), not by
candidate name.

Run (from repo root):
  uv run --no-project --with python-calamine python data-scraper/eci_up/check_form20.py up data-scraper/output/UP
"""

import csv
import hashlib
import re
import sys
from pathlib import Path

from python_calamine import CalamineWorkbook

YEARS = (2017, 2007)
GAP_SEATS = {2017: (33, 79, 124, 141, 173, 187, 200, 256, 257, 258, 259, 260, 264, 394),
             2007: (11, 32, 33, 35, 37, 39, 44, 45, 104, 106, 172, 206, 209, 240, 245, 304, 370)}


def number(cell):
    if isinstance(cell, float) and cell == int(cell):
        return int(cell)
    if isinstance(cell, str) and re.fullmatch(r"\s*\d+\s*", cell):
        return int(cell)
    return None


def candidate_rows(path, minimum):
    """Yield (method, sheet, {column: value}) for every row, or row sum, that could hold the totals."""
    book = CalamineWorkbook.from_path(str(path))
    for sheet in book.sheet_names:
        rows = book.get_sheet_by_name(sheet).to_python(skip_empty_area=False)[:3000]
        # columns the sheet's own headings call "votes secured" (plus a NOTA column)
        headed = {k for row in rows[:14] for k, c in enumerate(row)
                  if isinstance(c, str) and re.search(r"secu|\bNOTA\b", c, re.I)}
        sums, booths = {}, 0
        for row in rows:
            values = {k: number(c) for k, c in enumerate(row) if number(c) is not None}
            if len(values) < minimum:
                continue
            label = " ".join(str(c) for c in row if isinstance(c, str))
            if re.search(r"total|योग", label, re.I):
                yield "total row", sheet, values, headed
                continue
            if re.search(r"postal|ballot paper|डाक", label, re.I):
                continue
            ordered = [values[k] for k in sorted(values)]
            if sum(b - a == 1 for a, b in zip(ordered, ordered[1:])) > len(ordered) * 0.7:
                continue  # the column-numbering header row
            yield "single row", sheet, values, headed
            if re.search(r"[A-Za-zऀ-ॿ,]", label) or (len(row) > 1 and number(row[1]) is not None):
                booths += 1
                for k, v in values.items():
                    sums[k] = sums.get(k, 0) + v
        if booths > 100:
            yield "sum of polling-station rows", sheet, sums, headed


def candidate_blocks(columns, count, headed):
    """
    Candidate votes sit in equally spaced columns (side by side, or every third one beside a
    serial number and party). Yield each such block that could hold this seat's candidates, so
    that an unrelated figure elsewhere in the row can never count as a match.
    """
    if not columns:
        return
    by_heading = {k: v for k, v in columns.items() if k in headed}
    if count - 1 <= len(by_heading) <= count + 1:  # also covers tables split side by side
        yield by_heading
    for step in (1, 2, 3):
        for start in sorted(columns):
            block = {k: columns[k] for k in range(start, start + step * count, step) if k in columns}
            if len(block) >= count - 1:  # one column (NOTA) may be absent from the block
                yield block


def match(columns, candidates, key):
    pool, found = dict(columns), {}
    for index, c in sorted(enumerate(candidates), key=lambda t: -t[1][key]):
        column = next((k for k, v in sorted(pool.items()) if v == c[key]), None)
        if column is not None:
            found[index] = pool.pop(column)
    return found


def add_columns(path, values):
    """Rewrite a CSV with extra columns; existing columns and values stay as they were."""
    with open(path, newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        fields, rows = list(reader.fieldnames), list(reader)
    for row in rows:
        extra = values(row)
        row.update(extra)
        fields += [k for k in extra if k not in fields]
    # write beside the original and swap it in only once complete
    temporary = path.with_name(path.name + ".tmp")
    with open(temporary, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(rows)
    temporary.replace(path)


def main(root, out_dir):
    out = Path(out_dir)
    seat_report, differences = [], []
    candidate_flags, seat_flags = {}, {}
    for year in YEARS:
        results, seats = {}, {}
        with open(out / f"results_{year}.csv", encoding="utf-8") as f:
            for r in csv.DictReader(f):
                results.setdefault(int(r["ac_no"]), []).append(dict(
                    name=r["candidate_name"], party=r["party"], total=int(r["total_votes"]),
                    general=int(r["general_votes"])))
        with open(out / f"constituencies_{year}.csv", encoding="utf-8") as f:
            seats = {int(r["ac_no"]): r for r in csv.DictReader(f)}

        for seat in GAP_SEATS[year]:
            path = Path(root) / str(year) / "form20" / f"{seat:03d}.xls"
            candidates = results[seat]
            record = dict(election_year=year, ac_no=seat, ac_name=seats[seat]["ac_name"])
            if not path.exists():
                seat_flags[(year, seat)] = "no_file"
                for index in range(len(candidates)):
                    candidate_flags[(year, seat, index)] = ("no_file", "", "")
                seat_report.append({**record, "outcome": "no_file"})
                continue
            options = [(len(match(block, candidates, key)), method != "single row", key == "general", key, method, block)
                       for method, _, v, headed in candidate_rows(path, len(candidates))
                       for block in candidate_blocks(v, len(candidates), headed) for key in ("general", "total")]
            if not options:  # no row we can read: say so and carry on with the other seats
                seat_flags[(year, seat)] = "unrecognised_layout"
                for index in range(len(candidates)):
                    candidate_flags[(year, seat, index)] = ("not_verified", "", "")
                seat_report.append({**record, "outcome": "unrecognised_layout"})
                continue
            count, _, _, key, method, values = max(options, key=lambda o: o[:3])
            found = match(values, candidates, key)

            # pair each unmatched candidate with the closest unused figure
            unused = list(values.values())
            for v in found.values():
                unused.remove(v)
            gaps = []
            for index, c in enumerate(candidates):
                if index in found:
                    candidate_flags[(year, seat, index)] = ("matches", found[index], key)
                else:
                    near = min(unused, key=lambda v: abs(v - c[key])) if unused else None
                    # a figure far from the ECI one means the column is absent, not different
                    close = near is not None and abs(near - c[key]) <= 10
                    gaps.append(near - c[key] if close else None)
                    candidate_flags[(year, seat, index)] = (
                        ("differs", near, key) if close else ("figure_not_found", "", key))
                    if close:
                        unused.remove(near)
                    differences.append(dict(election_year=year, ac_no=seat, candidate_name=c["name"],
                                            party=c["party"], eci_votes=c[key],
                                            form20_votes=near if close else "",
                                            compared="non-postal" if key == "general" else "total"))

            eci_sum = sum(c["total"] for c in candidates)
            summary_valid = seats[seat].get("valid_votes")
            record.update(candidates=len(candidates), confirmed=count,
                          compared="non-postal" if key == "general" else "total", method=method,
                          source_sha256=hashlib.sha256(path.read_bytes()).hexdigest())
            if count == len(candidates):
                record["outcome"] = "all_candidates_match_detailed_results"
            elif all(g is not None for g in gaps):
                record["outcome"] = "differs_from_detailed_results"
                record["form20_minus_detailed"] = sum(gaps)
                if year == 2007:
                    record["summary_minus_detailed"] = int(summary_valid) - eci_sum
            else:
                record["outcome"] = "some_figures_not_found"
            if year == 2007:
                ordered = sorted((c["total"] for c in candidates), reverse=True)
                record["winning_margin"] = ordered[0] - ordered[1]
            seat_flags[(year, seat)] = record["outcome"]
            seat_report.append(record)

    fields = ["election_year", "ac_no", "ac_name", "outcome", "candidates", "confirmed", "compared", "method",
              "form20_minus_detailed", "summary_minus_detailed", "winning_margin", "source_sha256"]
    for name, columns, rows in (
            ("form20_check.csv", fields, seat_report),
            ("form20_differences.csv",
             ["election_year", "ac_no", "candidate_name", "party", "compared", "eci_votes", "form20_votes"],
             differences)):
        with open(out / name, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=columns)
            w.writeheader()
            w.writerows(rows)

    for year in YEARS:
        position = {}

        def candidate(row):
            seat = int(row["ac_no"])
            index = position.get(seat, 0)  # same row order the comparison read
            position[seat] = index + 1
            flag, votes, basis = candidate_flags.get((year, seat, index), ("not_checked", "", ""))
            compared = {"general": "non-postal", "total": "total", "": ""}[basis]
            return dict(form20_check=flag, form20_votes=votes, form20_compared=compared)

        add_columns(out / f"results_{year}.csv", candidate)
        add_columns(out / f"constituencies_{year}.csv",
                    lambda row: dict(form20_seat_check=seat_flags.get((year, int(row["ac_no"])), "not_checked")))

    for r in seat_report:
        extra = ""
        if "form20_minus_detailed" in r:
            extra = f" form-detail {r['form20_minus_detailed']} summary-detail {r.get('summary_minus_detailed')} margin {r.get('winning_margin')}"
        print(r["election_year"], r["ac_no"], r["outcome"], f"{r.get('confirmed', '-')}/{r.get('candidates', '-')}", extra)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
