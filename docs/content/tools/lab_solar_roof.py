"""The tables of the lab "Solar roof" (content/labs/solar-roof): days of a hostel's solar panels we made up, from fixed seeds.

    python3 docs/content/tools/lab_solar_roof.py     (needs numpy)

Writes days.csv, the learner's, and other.csv, the second table a check also runs on: another roof, fewer days, more dust.
In both, bright days are also the hot ones, though heat itself takes units away; dust takes a little more each day until
the panels are washed by hand or by rain; the last bit of sunshine adds less than the first; on some days nothing was
noted, and on some the supply was off and the roof made 0. Run again, it writes the same bytes.
"""
import datetime

import numpy as np

from lab_table import folder, write

OUT = folder("solar-roof")
# By month: usual sunshine hours, usual afternoon heat, chance of a rain that washes the panels.
SUN = [7.4, 8.3, 8.7, 9.1, 9.0, 5.6, 3.7, 3.9, 5.7, 7.6, 7.7, 7.2]
HEAT = [29, 32, 36, 39, 40, 34, 30, 29, 31, 32, 30, 28]
RAIN = [0, 0, 0.01, 0.02, 0.05, 0.3, 0.5, 0.45, 0.25, 0.07, 0.02, 0]


def days(seed, first, count, size, dust_loss):
    r = np.random.default_rng(seed)
    rows, dust, due = [], int(r.integers(5, 20)), 30
    for i in range(count):
        day = first + datetime.timedelta(days=i)
        m = day.month - 1
        cloud = r.normal(0, 1)
        sun = float(np.clip(SUN[m] + 1.5 * cloud - 0.5 * (r.random() < 0.12) * r.gamma(3, 1.2), 0.3, 11.2))
        temp = HEAT[m] + 1.3 * (sun - SUN[m]) + r.normal(0, 1.6)
        if r.random() < RAIN[m] or dust >= due:
            dust, due = 0, int(r.integers(24, 58))
        units = size * (9 + 17.5 * sun - 0.82 * sun**2 - 0.55 * (temp - 25) - dust_loss * dust) + r.normal(0, 4.2)
        units = max(units, 1.5)
        what = r.random()
        shown = "" if what < 0.013 else "0.0" if what < 0.021 else f"{units:.1f}"
        rows.append((day.isoformat(), shown, f"{sun:.1f}", f"{temp:.1f}", dust))
        dust += 1
    return rows


if __name__ == "__main__":
    for name, made in (("days.csv", days(12, datetime.date(2020, 1, 1), 2192, 1.0, 0.42)), ("other.csv", days(40, datetime.date(2021, 6, 1), 1500, 1.35, 0.6))):
        write(OUT / name, ["date", "units", "sun", "temp", "dust"], made)
        print(name, len(made), "rows")
