"""The tables of the lab "Flat rents" (content/labs/flat-rents): rented flats of one city that we made up, from a fixed seed.

    python3 docs/content/tools/lab_flat_rents.py     (needs numpy)

Writes flats.csv and new.csv, the learner's, and other-flats.csv and other-new.csv, the second set a check also runs on:
other flats, rents about a third higher, and one more area. new.csv is flats of the same city without their rent, which is
kept in answers.csv (answers-other.csv for the second set). In both sets the rent is mostly size times what a square foot
costs in that area, a little more for a higher floor and furniture, less for age and for the way to the metro, and then the
luck of the bargain, which no column holds: nobody can guess it. Run again, it writes the same bytes.
"""
import numpy as np
from lab_table import folder, write

OUT = folder("flat-rents")
# How many of 100 flats are in the area; rupees a month for a square foot there; usual km to the metro; usual age.
AREAS = [("Baner", 17, 22.5, 3.4, 7), ("Hadapsar", 21, 15.0, 4.6, 9), ("Katraj", 12, 11.0, 5.2, 14), ("Kothrud", 20, 19.0, 1.7, 17), ("Viman Nagar", 11, 22.0, 2.7, 11), ("Wakad", 19, 16.5, 3.8, 6)]
OTHER = [("Baner", 14, 28.5, 3.2, 8), ("Hadapsar", 18, 20.5, 4.4, 10), ("Katraj", 13, 16.5, 5.0, 13), ("Kothrud", 17, 25.0, 1.8, 16), ("Undri", 14, 13.5, 5.6, 5), ("Viman Nagar", 9, 28.0, 2.6, 12), ("Wakad", 15, 22.0, 3.6, 7)]


def write_answers(path, values):
    path.write_bytes(("\n".join(map(str, values)) + "\n").encode())


def flats(seed, count, areas, first, base):
    r = np.random.default_rng(seed)
    share = np.array([a[1] for a in areas], float)
    which = r.choice(len(areas), count, p=share / share.sum())
    rate, metro0, age0 = (np.array([a[i] for a in areas], float)[which] for i in (2, 3, 4))
    bedrooms = r.choice([1, 2, 3, 4], count, p=[0.24, 0.45, 0.26, 0.05])
    size = np.clip(130 + 320 * bedrooms + r.normal(0, 80, count), 300, None).round().astype(int)
    floor = np.minimum(r.integers(0, 13, count), r.integers(0, 16, count))
    age = np.clip(r.gamma(3, age0 / 3), 0, 45).round().astype(int)
    metro = np.clip(metro0 * r.lognormal(0, 0.35, count), 0.2, 14).round(1)
    furnished = (r.random(count) < 0.35).astype(int)
    rent = base + rate * size + 500 * bedrooms + 90 * floor - 110 * age - 450 * metro + 3_800 * furnished + r.normal(0, 1_850, count)
    rent = (np.clip(rent, 3_000, None) / 100).round().astype(int) * 100
    name = np.array([a[0] for a in areas])[which]
    return [(first + i, name[i], size[i], bedrooms[i], floor[i], age[i], metro[i], furnished[i], rent[i]) for i in range(count)]


if __name__ == "__main__":
    head = ["flat", "area", "size", "bedrooms", "floor", "age", "metro_km", "furnished", "rent"]
    for known, unknown, answers, seed, count, new, areas, base in (("flats.csv", "new.csv", "answers.csv", 71, 1_600, 400, AREAS, 4_200), ("other-flats.csv", "other-new.csv", "answers-other.csv", 72, 1_480, 360, OTHER, 6_000)):
        rows = flats(seed, count + new, areas, 1_001, base)
        write(OUT / known, head, rows[:count])
        write(OUT / unknown, head[:-1], [x[:-1] for x in rows[count:]])
        write_answers(OUT / answers, [x[-1] for x in rows[count:]])
        print(known, count, "rows,", unknown, new, "rows")
