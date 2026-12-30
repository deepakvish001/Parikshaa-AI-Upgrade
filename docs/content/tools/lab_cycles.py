"""The tables of the lab "City cycles" (content/labs/city-cycles): rides we made up, from a fixed seed.

    python3 docs/content/tools/lab_cycles.py     (needs numpy)

Writes stands.csv and rides.csv, the learner's, and other-stands.csv and other-rides.csv, the second pair a check also
runs on: other rides, two stands more, and other stands that nobody starts from. In both, two stands in different wards
share a name, some rides have no stand at their end, and some last exactly 45 minutes. Run again, it writes the same bytes.
"""
import csv
import datetime
import io
import pathlib

import numpy as np

OUT = pathlib.Path(__file__).resolve().parents[3] / "content" / "labs" / "city-cycles"
# Two are called Station Road, in two wards. How much each is used comes last: nobody starts from one with 0.
STANDS = [
    ("S01", "Station Road", "North", 24, 9), ("S02", "Lake Gate", "North", 16, 5), ("S03", "Old Fort", "North", 12, 3), ("S04", "Bus Depot", "East", 20, 7),
    ("S05", "Science College", "East", 18, 8), ("S06", "Station Road", "East", 14, 4), ("S07", "Textile Market", "East", 10, 2), ("S08", "City Library", "West", 16, 6),
    ("S09", "Stadium", "West", 22, 3), ("S10", "Hill View", "West", 8, 0), ("S11", "River Park", "South", 14, 5), ("S12", "Temple Tank", "South", 10, 2),
    ("S13", "New Colony", "South", 12, 4), ("S14", "Dairy Circle", "South", 8, 0),
]
OTHER = [(i, n, w, d, {"S07": 0, "S10": 2, "S14": 3}.get(i, u)) for i, n, w, d, u in STANDS] + [("S15", "Tech Park", "East", 26, 8), ("S16", "Museum", "West", 10, 0)]
# How many start in each hour: to work and college in the morning, home in the evening.
HOURS = np.array([0.2, 0.1, 0.05, 0.05, 0.2, 1, 2.6, 5, 7.6, 6, 3.4, 2.6, 2.7, 2.8, 2.6, 3, 4.6, 7, 9.2, 7.4, 4.4, 2.6, 1.3, 0.5])


def rides(seed, count, stands):
    r = np.random.default_rng(seed)
    use = np.array([s[4] for s in stands], float)
    start = r.choice(len(stands), count, p=use / use.sum())
    # A cycle may be left anywhere, also where few begin.
    end = r.choice(len(stands), count, p=(use + 1) / (use + 1).sum())
    day = r.integers(0, 91, count)
    hour = r.choice(24, count, p=HOURS / HOURS.sum())
    minute = r.integers(0, 60, count)
    plan = np.where(r.random(count) < 0.64, "member", "casual")
    long = np.where(plan == "member", r.gamma(5, 3.1, count), r.gamma(4.2, 7, count))
    minutes = np.clip(long.round(), 2, 180).astype(int)
    lost = r.random(count) < 0.017
    rows = [
        (datetime.datetime(2025, 7, 1) + datetime.timedelta(days=int(d), hours=int(h), minutes=int(m)), stands[a][0], "" if gone else stands[b][0], int(n), p)
        for d, h, m, a, b, n, p, gone in zip(day, hour, minute, start, end, minutes, plan, lost)
    ]
    return [(i + 1, t.strftime("%Y-%m-%d %H:%M"), *rest) for i, (t, *rest) in enumerate(sorted(rows))]


def written(head, rows):
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\n")
    w.writerow(head)
    w.writerows(rows)
    return out.getvalue().encode()


if __name__ == "__main__":
    for before, stands, seed, count in (("", STANDS, 23, 9_000), ("other-", OTHER, 58, 3_000)):
        made = rides(seed, count, stands)
        (OUT / f"{before}stands.csv").write_bytes(written(["stand_id", "name", "ward", "docks"], [s[:4] for s in stands]))
        (OUT / f"{before}rides.csv").write_bytes(written(["ride_id", "started", "from_stand", "to_stand", "minutes", "plan"], made))
        print(f"{before}rides.csv", len(made), "rows")
