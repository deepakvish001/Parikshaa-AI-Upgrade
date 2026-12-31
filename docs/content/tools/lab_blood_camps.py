"""The table of the lab "Blood camps" (content/labs/blood-camps): visits we made up, from a fixed seed.

    python3 docs/content/tools/lab_blood_camps.py     (needs numpy)

Writes visits.csv, the learner's, and other.csv, the second one a check also runs on: other visits, one camp more, and
the haemoglobin meter broken at another camp. In both, a donor comes to one place, up to four times in the year and never
sooner than 91 days; every camp is on a Sunday; some visits have no hb; and one camp has mostly women, whose hb is lower, so it sends back a larger
share of its visitors. Run again, it writes the same bytes.
"""
import datetime

import numpy as np

from lab_table import folder, write

# The place, how many donors it has, the share of women among them, the day of its first camp of the year.
CAMPS = [
    ("Town Hall", 330, 0.34, 11), ("Railway Colony", 245, 0.22, 18), ("Engineering College", 280, 0.27, 25), ("Nursing College", 125, 0.9, 32), ("Bus Stand", 150, 0.12, 39),
    ("Cloth Market", 185, 0.2, 46), ("Court Road", 110, 0.3, 53), ("Sports Ground", 135, 0.16, 60), ("Temple Ground", 170, 0.38, 67),
]
MORE = [("Airport Road", 205, 0.25, 74)]
GROUPS = [("O+", 0.35), ("B+", 0.32), ("A+", 0.21), ("AB+", 0.07), ("O-", 0.02), ("B-", 0.015), ("A-", 0.01), ("AB-", 0.005)]


def visits(seed, camps, size, broken):
    """broken: the camp and the round at which the meter for hb did not work for most of the day."""
    r = np.random.default_rng(seed)
    rows, donor = [], 1000
    for camp, many, women, first in camps:
        for _ in range(int(many * size)):
            donor += int(r.integers(1, 4))
            woman = r.random() < women
            age = int(np.clip(r.gamma(4, 2.2) + 18 if "College" in camp else r.normal(35, 9), 18, 62))
            group = r.choice([g for g, _ in GROUPS], p=[p for _, p in GROUPS])
            usual = r.normal(13.0, 0.9) if woman else r.normal(14.6, 0.95)
            faithful = r.beta(1.5, 1.9)
            came = [k for k in range(4) if r.random() < faithful] or [int(r.integers(4))]
            for k in came:
                hb = round(float(usual + r.normal(0, 0.5)), 1)
                given = hb >= 12.5 and r.random() > 0.02
                missed = r.random() < (0.72 if (camp, k) == broken else 0.02)
                day = datetime.date(2025, 1, 1) + datetime.timedelta(days=first + 91 * k - 7)
                rows.append((day.isoformat(), camp, r.random(), f"D{donor}", "F" if woman else "M", age, group, "" if missed else hb, "given" if given else "sent back"))
    return [(i + 1, day, camp, *rest) for i, (day, camp, _, *rest) in enumerate(sorted(rows))]


if __name__ == "__main__":
    out = folder("blood-camps")
    head = ["visit_id", "day", "camp", "donor_id", "sex", "age", "blood_group", "hb", "result"]
    for name, made in (("visits", visits(31, CAMPS, 1, ("Cloth Market", 1))), ("other", visits(32, CAMPS + MORE, 0.55, ("Railway Colony", 2)))):
        write(out / f"{name}.csv", head, made)
        print(f"{name}.csv", len(made), "rows")
