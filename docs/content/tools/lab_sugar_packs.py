"""The table of the lab "One-kilo packs" (content/labs/sugar-packs): sugar packs we made up, from a fixed seed.

    python3 docs/content/tools/lab_sugar_packs.py     (needs numpy)

Writes packs.csv, the learner's, and other.csv, the second table a check also runs on: other packs and days, and one machine
more. In both, each machine has its own mean and spread, one slowly drifts light, one has a weight whose decimal point was
lost (1004.8 became 10048), a few packs are really badly filled, and one machine is new: it has filled a handful of
packs on the last day, one of them far too heavy. Run again, it writes the same bytes.
"""
import datetime

import numpy as np
from lab_table import folder, write

OUT = folder("sugar-packs")
# How many of 100 packs, the mean and the spread in grams, and how much lighter it is on the last day than on the first.
MACHINES = [("A", 24, 1006.0, 2.4, 0), ("B", 17, 1013.0, 6.0, 0), ("C", 22, 1008.0, 3.6, 0), ("D", 20, 1010.0, 3.0, 11), ("E", 17, 1005.5, 2.7, 0)]
OTHER = [("A", 15, 1007.0, 3.0, 0), ("B", 19, 1012.0, 3.4, 13), ("C", 18, 1009.5, 5.6, 0), ("D", 21, 1006.0, 2.3, 0), ("E", 13, 1008.0, 3.8, 0), ("G", 14, 1011.0, 4.5, 0)]


def packs(seed, count, machines, first, days, lost, new):
    r = np.random.default_rng(seed)
    share = np.array([m[1] for m in machines], float)
    which = r.choice(len(machines), count, p=share / share.sum())
    day = r.integers(0, days, count)
    shift = r.choice(["day", "night"], count, p=[0.6, 0.4])
    mean, wide, drift = (np.array([m[i] for m in machines], float)[which] for i in (2, 3, 4))
    # The night shift fills a little lighter, too little to see without looking.
    grams = r.normal(mean - drift * day / (days - 1) - (shift == "night") * 0.4, wide)
    # The bag slipped: half a dozen packs are really far too light or too heavy.
    slip = r.choice(count, 7, replace=False)
    grams[slip] += r.choice([-1, 1], 7, p=[0.7, 0.3]) * r.uniform(24, 45, 7)
    name = np.array([m[0] for m in machines])[which]
    # A decimal point is lost on one pack, in the middle of the time.
    at = np.flatnonzero((name == lost) & (day == days // 2))[0]
    grams = grams.round(1)
    grams[at] = round(grams[at] * 10)
    rows = [(int(d), s, m, g) for d, s, m, g in zip(day, shift, name, grams)]
    # The new machine, on the last day only.
    fresh = r.normal(1006, 3, new).round(1)
    fresh[new * 2 // 3] = 1047.5
    rows += [(days - 1, "day", "F", g) for g in fresh]
    rows.sort(key=lambda x: (x[0], x[1]))
    return [(20_001 + n, (first + datetime.timedelta(days=d)).isoformat(), s, m, f"{g:.1f}") for n, (d, s, m, g) in enumerate(rows)]


if __name__ == "__main__":
    head = ["pack_id", "filled_on", "shift", "machine", "grams"]
    for name, seed, count, machines, first, days, lost, new in (("packs.csv", 12, 4_800, MACHINES, datetime.date(2025, 9, 1), 42, "E", 10), ("other.csv", 90, 3_300, OTHER, datetime.date(2025, 11, 3), 35, "A", 13)):
        made = packs(seed, count, machines, first, days, lost, new)
        write(OUT / name, head, made)
        print(name, len(made), "rows")
