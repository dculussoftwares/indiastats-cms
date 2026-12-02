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


# Hand-checked on 2026-12-02 against Wikipedia constituency pages (MLA tables) and our own 2002/2007
# winners. A pair is accepted only when the named winner of the old seat equals the MLA listed for the
# same-named seat in at least one of the two elections, with the same district where stated.
# current ac_no: (old ac_no, evidence)
REVIEWED = {
    17: (5, "2007 winner (Sheesh Ram, BSP)"),
    29: (15, "2002 and 2007 winners"),
    80: (354, "2002 and 2007 winners"),
    109: (321, "2002 winner (Sandhya Katheriya)"),
    121: (37, "2002 and 2007 winners (Bareilly); old 127 is Barabanki and old 258 Allahabad"),
    151: (60, "2002 winner (Narendra Singh Verma, BJP)"),
    162: (76, "2007 winner (Kuldeep Singh Sengar, SP), Unnao"),
    225: (315, "2002 and 2007 winners (Jhansi)"),
    240: (268, "2002 and 2007 winners (Fatehpur); old 128 does not match"),
    267: (129, "2007 winner (Amresh Kumar, BSP), Barabanki; old 153 is Rudhauli (Basti)"),
    271: (122, "2002 winner (Abbas Ali Zaidi, SP), Ayodhya"),
    355: (203, "2002 and 2007 winners (Mau)"),
    358: (205, "2002 winner (Ghoora Ram, BSP), Ballia"),
    359: (208, "2002 and 2007 winners (Ballia)"),
    373: (218, "2002 and 2007 winners (Ghazipur)"),
}
# Checked and NOT same-name: Rudhauli (309) was called Ramnagar (old 153) before 2008, so it is a rename.
# Left unresolved (sources inconclusive): Mant, Dhaurahra, Karachhana, Kaptanganj, Shahabad.
RENAMED = {309: 153}


def main():
    old02, old07, cur = load(2002), load(2007), load(2012)

    # 1. numbering check. Both years must list exactly the same seat numbers: refuse to build otherwise.
    if set(old02) != set(old07):
        print(f"ERROR: seat numbers differ between 2002 and 2007: only 2002 {sorted(set(old02) - set(old07))}, "
              f"only 2007 {sorted(set(old07) - set(old02))}", file=sys.stderr)
        sys.exit(1)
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

    # 4. hand-checked decisions override the automatic result for those seats
    for c, (o, why) in REVIEWED.items():
        cn, cr = cur[c]
        on, orr, _ = old[o]
        kind = "exact" if norm(cn) in {norm(on), norm(old07[o][0])} else "spelling"
        uncertain[:] = [u for u in uncertain if u["currentAssemblyId"] != f"up-ac{c:03d}"]
        matches[:] = [m for m in matches if m["currentNo"] != c]
        entry = {"currentAssemblyId": f"up-ac{c:03d}", "currentNo": c, "currentName": cn, "formerSeatNo": o,
                 "formerName": on, "match": kind, "reviewed": why}
        if cr != orr:
            entry.update({"reservationChanged": True, "formerReservation": orr, "currentReservation": cr})
        matches.append(entry)
        matched_cur.add(c)
    for c, o in RENAMED.items():
        uncertain[:] = [u for u in uncertain if u["currentAssemblyId"] != f"up-ac{c:03d}"]
        uncertain.append({"currentAssemblyId": f"up-ac{c:03d}", "currentName": cur[c][0], "formerSeatNo": o,
                          "formerName": old[o][0], "reason": "renamed"})

    new_seats = sorted(f"up-ac{c:03d}" for c in cur if c not in matched_cur)
    matches.sort(key=lambda m: m["currentNo"])
    # reorder keys per spec
    matches = [{k: m[k] for k in ("currentAssemblyId", "currentNo", "currentName", "formerSeatNo", "formerName", "match",
                    "reservationChanged", "formerReservation", "currentReservation", "reviewed") if k in m} for m in matches]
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
