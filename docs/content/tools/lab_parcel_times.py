"""The table of the lab "How long a parcel takes" (content/labs/parcel-times): parcels we made up, from a fixed seed.

    python3 docs/content/tools/lab_parcel_times.py     (needs numpy)

Writes parcels.csv, the learner's, and other.csv, the second table a check also runs on: other parcels, and one city more.
In both, the hours have a long tail on the right, Nashik and Indore have nearly the same mean and a very different spread,
some parcels take exactly the promised hours, and a few went astray for days. Run again, it writes the same bytes.
"""
import datetime

import numpy as np
from lab_table import folder, write

OUT = folder("parcel-times")
# How many of 100 parcels go there, the hours promised, the least a parcel needs, and the two numbers of its gamma tail.
CITIES = [("Pune", 27, 36, 9, 2.2, 7.6), ("Nagpur", 16, 72, 26, 2.0, 11.5), ("Nashik", 17, 48, 26, 4.6, 2.6), ("Indore", 14, 48, 11, 1.55, 17.5), ("Surat", 17, 48, 13, 2.4, 7.9), ("Kolhapur", 9, 48, 15, 1.9, 10.5)]
OTHER = [("Pune", 20, 36, 10, 2.1, 8.0), ("Nagpur", 13, 72, 24, 2.2, 11.0), ("Nashik", 19, 48, 25, 4.9, 2.6), ("Indore", 17, 48, 10, 1.6, 17.6), ("Surat", 12, 48, 14, 2.2, 8.4), ("Kolhapur", 8, 48, 16, 2.0, 10.0), ("Belagavi", 11, 60, 22, 1.8, 13.0)]


def parcels(seed, count, cities, first):
    r = np.random.default_rng(seed)
    share = np.array([c[1] for c in cities], float)
    where = r.choice(len(cities), count, p=share / share.sum())
    day = r.integers(0, 61, count)
    weight = np.clip(r.gamma(1.6, 1.3, count), 0.1, 20).round(1)
    least, shape, scale = (np.array([c[i] for c in cities], float)[where] for i in (3, 4, 5))
    sunday = np.array([(first + datetime.timedelta(days=int(d))).weekday() == 6 for d in day])
    # What is booked on a Sunday waits a little; a heavy one is a little slower; a few go to the wrong city first.
    hours = least + r.gamma(shape, scale) + sunday * r.uniform(1, 8, count) + weight * 0.4
    astray = r.random(count) < 0.0035
    hours = np.where(astray, hours + r.uniform(90, 260, count), hours)
    names = np.array([c[0] for c in cities])[where]
    # The two cities that the lab compares: the slower one is moved until the means are as good as the same.
    a, b = names == "Nashik", names == "Indore"
    hours[b] += hours[a].mean() - hours[b].mean()
    hours = np.clip(hours.round(), 4, None).astype(int)
    order = np.argsort(day, kind="stable")
    return [(70_001 + n, (first + datetime.timedelta(days=int(day[i]))).isoformat(), names[i], weight[i], cities[where[i]][2], hours[i]) for n, i in enumerate(order)]


if __name__ == "__main__":
    head = ["parcel_id", "booked_on", "city", "weight_kg", "promised", "hours"]
    for name, seed, count, cities, first in (("parcels.csv", 41, 4_600, CITIES, datetime.date(2025, 9, 1)), ("other.csv", 77, 3_100, OTHER, datetime.date(2025, 11, 1))):
        write(OUT / name, head, parcels(seed, count, cities, first))
        print(name, count, "rows")
