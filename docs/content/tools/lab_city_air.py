"""The tables of the lab "City air" (content/labs/city-air): readings of dust we made up, from a fixed seed.

    python3 docs/content/tools/lab_city_air.py     (needs numpy)

Writes air.csv, the learner's, and other.csv, the second table a check also runs on: another winter, one monitor more. A
reading is due every 3 hours. Some are empty, and some rows are not there at all. Bus Depot has the worst air and was off
in the worst days, so its plain average looks better than it is. In the learner's table some monitor has a row at every
time; in the second one a power cut took all of them at once. Run again, it writes the same bytes.
"""
import datetime

import numpy as np

from lab_table import folder, write

OUT = folder("city-air")
MONITORS = [("Bus Depot", 1.13), ("Lake Park", 0.66), ("Mill Road", 1.08), ("Old Fort", 0.88)]
OTHER = MONITORS + [("Science College", 0.95)]
# 0:00, 3:00 and so on: cold nights hold the dust down, afternoons let it go.
HOURS = np.array([1.24, 1.14, 1.10, 1.16, 0.84, 0.68, 0.86, 1.18])
# How bad each month is, taken from its middle to the middle of the next one.
SEASON = {9: 34, 10: 62, 11: 112, 12: 128, 1: 120, 2: 90}


def readings(seed, start, days, monitors, smog, off, cut):
    """smog: (first day, days) of the bad week. off: the same, for each time Bus Depot was silent. cut: a time when all were."""
    r = np.random.default_rng(seed)
    steps = days * 8
    drift = np.zeros(steps)
    for i in range(1, steps):
        drift[i] = 0.93 * drift[i - 1] + r.normal(0, 0.105)
    rows, seen = [], {}
    for i in range(steps):
        at = start + datetime.timedelta(hours=3 * i)
        day = i / 8
        mid = at.replace(day=15, hour=0)
        a, b = (at.month, at.month % 12 + 1) if at >= mid else ((at.month - 2) % 12 + 1, at.month)
        part = ((at - mid).days / 30.4) % 1
        level = SEASON.get(a, 34) * (1 - part) + SEASON[b] * part
        bad = 1 + 1.6 * max(0, np.sin(np.pi * (day - smog[0]) / smog[1])) if smog[0] <= day < smog[0] + smog[1] else 1
        lost = []
        for name, much in monitors:
            pm = level * bad * much * HOURS[at.hour // 3] * float(np.exp(drift[i] * 0.8 + r.normal(0, 0.10)))
            chance, silent = r.random(), name == "Bus Depot" and any(a <= day < a + n for a, n in off)
            gone = silent or chance < 0.022 or (cut is not None and cut[0] <= i < cut[1])
            # Old Fort's sensor often stands still: the row is there and holds nothing.
            empty = r.random() < (0.045 if name == "Old Fort" else 0.012)
            lost.append((gone, silent, (at.strftime("%Y-%m-%d %H:%M"), name, "" if empty else f"{max(pm, 4):.1f}")))
        if cut is None and (all(g for g, _, _ in lost) or i in (0, steps - 1)):
            lost = [(s, s, row) for _, s, row in lost]
        rows += [row for g, _, row in lost if not g]
    return rows


if __name__ == "__main__":
    for file, seed, start, days, monitors, smog, off, cut in (
        ("air.csv", 5, datetime.datetime(2025, 9, 1), 150, MONITORS, (61, 11), [(62, 11), (100, 6)], None),
        ("other.csv", 66, datetime.datetime(2024, 10, 4, 6), 76, OTHER, (30, 9), [(31, 8)], (203, 207)),
    ):
        made = readings(seed, start, days, monitors, smog, off, cut)
        write(OUT / file, ["time", "monitor", "pm25"], made)
        print(file, len(made), "rows")
