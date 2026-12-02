#!/usr/bin/env python3
"""Build src/data/up-former-seat-map.json: current UP seats (2012 list) -> earlier
seat (2002/2007 list, pre-2008 delimitation) with the same name.

A same-name match does NOT mean the same area; it is only a naming link.
Usage: python3 data-scraper/eci_up/build_seat_map.py
"""
import csv, difflib, json, re, sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "data-scraper" / "output" / "UP"
OUT = ROOT / "src" / "data" / "up-former-seat-map.json"


def load(year):
    with open(SRC / f"constituencies_{year}.csv", newline="", encoding="utf-8") as f:
        return {int(r["ac_no"]): (r["ac_name"].strip(), r["reservation"].strip()) for r in csv.DictReader(f)}


def norm(name):
    s = name.upper()
    s = re.sub(r"\bCANT(?:T|ONMENT)?\b\.?", "CANT", s)
    s = re.sub(r"[^A-Z0-9]", "", s)
    return s


def spell(name):
    s = norm(name)
    s = s.replace("Y", "I").replace("W", "V").replace("H", "")
    s = re.sub(r"(.)\1+", r"\1", s)  # double letters / vowels
    return s


def main():
    old02, old07, cur = load(2002), load(2007), load(2012)

    # 1. numbering check
    mismatch = []
    for no in sorted(set(old02) | set(old07)):
        n2, n7 = old02.get(no), old07.get(no)
        if n2 is None or n7 is None or norm(n2[0]) != norm(n7[0]) or n2[1] != n7[1]:
            mismatch.append((no, n2, n7))
    for no, a, b in mismatch:
        print(f"numbering note: ac_no {no}: 2002={a} 2007={b}", file=sys.stderr)
    # Same numbering assumed; 2002 name is canonical, 2007 name kept as an alias.
    old = {no: (v[0], v[1], {norm(v[0]), norm(old07[no][0])}) for no, v in old02.items()}

    def keys(no, fn):
        return {fn(old[no][0]), fn(old07[no][0])}

    # 2. candidate pairs
    pairs = {}  # (cur, old) -> kind
    for c, (cn, _) in cur.items():
        for o in old:
            if norm(cn) in {norm(old[o][0]), norm(old07[o][0])}:
                pairs[(c, o)] = "exact"
            elif spell(cn) in keys(o, spell):
                pairs[(c, o)] = "spelling"

    by_cur, by_old = defaultdict(list), defaultdict(list)
    for (c, o) in pairs:
        by_cur[c].append(o)
        by_old[o].append(c)

    matches, uncertain = [], []
    matched_cur = set()
    for (c, o), kind in sorted(pairs.items()):
        cn, cr = cur[c]
        on, orr, _ = old[o]
        base = {"currentAssemblyId": f"up-ac{c:03d}", "currentName": cn, "formerSeatNo": o, "formerName": on}
        if len(by_cur[c]) > 1 or len(by_old[o]) > 1:
            uncertain.append({**base, "reason": "ambiguous"})
        elif cr != orr:
            matches.append({**base, "currentNo": c, "match": kind, "reservationChanged": True,
                            "formerReservation": orr, "currentReservation": cr})
        else:
            matches.append({**base, "currentNo": c, "match": kind})
        matched_cur.add(c)

    # 3. similar leftovers (never used as matches)
    for c, (cn, _) in cur.items():
        if c in matched_cur:
            continue
        best = max(old, key=lambda o: max(difflib.SequenceMatcher(None, spell(cn), spell(x)).ratio()
                                          for x in (old[o][0], old07[o][0])))
        ratio = max(difflib.SequenceMatcher(None, spell(cn), spell(x)).ratio() for x in (old[best][0], old07[best][0]))
        if ratio >= 0.85:
            uncertain.append({"currentAssemblyId": f"up-ac{c:03d}", "currentName": cn,
                              "formerSeatNo": best, "formerName": old[best][0], "reason": "similar-name"})
            matched_cur.add(c)

    new_seats = sorted(f"up-ac{c:03d}" for c in cur if c not in matched_cur)
    matches.sort(key=lambda m: m["currentNo"])
    # reorder keys per spec
    matches = [{k: m[k] for k in ("currentAssemblyId", "currentNo", "currentName", "formerSeatNo", "formerName", "match",
                    "reservationChanged", "formerReservation", "currentReservation") if k in m} for m in matches]
    uncertain.sort(key=lambda u: (u["currentAssemblyId"], u["formerSeatNo"]))

    data = {
        "stateCode": "UP",
        "generatedFrom": "constituencies_2002/2007/2012.csv",
        "note": ("Earlier seats (2002/2007, pre-2008 delimitation) matched to current seats by name only. "
                 "A same-name seat is NOT the same area; present it as 'earlier seat with the same name'. "
                 "2002 and 2007 share one old seat numbering. 'uncertain' entries are not used as matches."),
        "matches": matches,
        "uncertain": uncertain,
        "newSeats": new_seats,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    from collections import Counter
    print("exact", sum(m["match"] == "exact" for m in matches), "spelling", sum(m["match"] == "spelling" for m in matches),
          "uncertain", dict(Counter(u["reason"] for u in uncertain)), "new", len(new_seats))


if __name__ == "__main__":
    main()
