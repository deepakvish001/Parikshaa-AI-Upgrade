"""The tables of the lab "Rain gauges" (content/labs/rain-gauges): rain we made up, from a fixed seed.

    python3 docs/content/tools/lab_rain_gauges.py     (needs numpy)

Writes rain.csv and gauges.csv, the learner's, and other-rain.csv and other-gauges.csv, the second pair a check also runs
on: other years, one district more, and one gauge that is not in the list of gauges. rain.csv has a column for each month.
Some months are empty, two years of a gauge are empty from end to end, and in both lists one gauge has no rain at all to
show. In Velkudi the rain comes in October and November, not in the monsoon. Run again, it writes the same bytes.
"""
import numpy as np

from lab_table import folder, write

OUT = folder("rain-gauges")
MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
# A usual year in each district, month by month, in millimetres; and how many gauges it has.
DISTRICTS = {
    "Sagarpur": ([2, 1, 4, 15, 60, 520, 780, 540, 330, 130, 35, 8], 13), "Girivan": ([3, 3, 10, 35, 80, 610, 1150, 900, 420, 160, 45, 10], 6),
    "Madhupur": ([5, 6, 10, 14, 30, 115, 150, 140, 195, 85, 28, 8], 11), "Chandanpur": ([12, 14, 14, 8, 12, 130, 310, 365, 190, 40, 10, 8], 9),
    "Velkudi": ([30, 15, 12, 30, 50, 45, 60, 90, 115, 240, 345, 190], 7), "Balupur": ([5, 6, 5, 4, 10, 35, 90, 112, 45, 8, 3, 3], 4),
}
OTHER = {**{d: (m, {"Sagarpur": 8, "Madhupur": 7, "Balupur": 6}.get(d, n)) for d, (m, n) in DISTRICTS.items()}, "Parvatpur": ([95, 120, 140, 90, 60, 45, 70, 75, 50, 30, 35, 70], 5)}


def rain(seed, first, years, districts, blank, unlisted):
    r = np.random.default_rng(seed)
    homes = [d for d, (_, n) in districts.items() for _ in range(n)]
    r.shuffle(homes)
    gauges, rows = [], []
    kind = {(d, y): r.gamma(30, 1 / 30) for d in districts for y in range(years)}
    for i, home in enumerate(homes, 1):
        gauge = f"G{i:02d}"
        gauges.append((gauge, home, int(r.integers(4, 40) if home in ("Sagarpur", "Velkudi") else r.integers(900, 1500) if home in ("Girivan", "Parvatpur") else r.integers(180, 620))))
        here = r.uniform(0.82, 1.2)
        # Some gauges were put up later than the others.
        for y in range(int(r.integers(1, 5)) if r.random() < 0.3 else 0, years):
            wet = [float(m * here * kind[home, y] * r.gamma(5 if m > 80 else 0.9, 1 / (5 if m > 80 else 0.9))) for m in districts[home][0]]
            lost = r.random(12) < 0.02
            if (i, y) in blank:
                lost[:] = True
            rows.append((gauge, first + y, *("" if gone else f"{mm:.1f}" if mm >= 0.4 else "0" for mm, gone in zip(wet, lost))))
    # One gauge is on the list and has sent nothing yet.
    gauges.append((f"G{len(homes) + 1:02d}", "Madhupur", 540))
    return [g for g in gauges if g[0] != unlisted], rows


if __name__ == "__main__":
    for before, args in (("", (8, 2012, 12, DISTRICTS, [(9, 7), (31, 8)], None)), ("other-", (64, 2001, 9, OTHER, [(5, 6), (22, 5)], "G14"))):
        gauges, rows = rain(*args)
        write(OUT / f"{before}rain.csv", ["gauge", "year", *MONTHS], rows)
        write(OUT / f"{before}gauges.csv", ["gauge", "district", "height_m"], gauges)
        print(f"{before}rain.csv", len(rows), "rows")
