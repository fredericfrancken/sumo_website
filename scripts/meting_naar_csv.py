#!/usr/bin/env python3
"""Zet een tekstbestand van een tripode-instrument (ADV, ADP, LISST) om naar een schone CSV voor de website.

Gebruik:
  python3 scripts/adv_naar_csv.py invoer.txt public/data/uitvoer.csv

Wat het doet:
- slaat de regels over die met *** beginnen;
- maakt één tijdkolom ("time", UTC, formaat 2018-12-17 18:30:01);
- vervangt -999 en NaN door een lege waarde;
- laat Sal, Temp en Depth leeg als ze in het hele bestand 0 zijn (sensor niet beschikbaar);
- voegt Dir_deg toe (Dir staat in radialen; Dir_deg is in graden, 0-360).
Alleen de standaardbibliotheek van Python is nodig.
"""
import csv, math, sys
from datetime import datetime

src, dst = sys.argv[1], sys.argv[2]
lines = [l.rstrip("\n") for l in open(src, encoding="utf-8", errors="replace") if l.strip() and not l.startswith("***")]
header = lines[0].split()
rows = [l.split() for l in lines[1:]]
rows = [r for r in rows if len(r) == len(header)]
ix = {h: i for i, h in enumerate(header)}

def num(s):
    try:
        v = float(s)
    except ValueError:
        return None
    return None if (math.isnan(v) or v == -999) else v

data = [[num(v) for v in r] for r in rows]
for col in ("Sal", "Temp", "Depth"):  # alles 0 = niet gelogd
    if col in ix and all((r[ix[col]] in (0.0, None)) for r in data):
        for r in data:
            r[ix[col]] = None

time_cols = ("Year", "Month", "Day", "Hour", "Min", "Sec")
keep = [h for h in header if h not in time_cols]
out_header = ["time"] + keep + (["Dir_deg"] if "Dir" in ix else [])

with open(dst, "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(out_header)
    for r in data:
        t = datetime(*(int(r[ix[c]]) for c in time_cols)).strftime("%Y-%m-%d %H:%M:%S")
        vals = ["" if r[ix[h]] is None else repr(round(r[ix[h]], 6)) for h in keep]
        if "Dir" in ix:
            d = r[ix["Dir"]]
            vals.append("" if d is None else repr(round(math.degrees(d) % 360, 2)))
        w.writerow([t] + vals)
print(f"{len(data)} rijen geschreven naar {dst}")
