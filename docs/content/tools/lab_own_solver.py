"""The tables of the lab "House prices, your own model" (content/labs/own-solver): sold houses of one city that we made up,
from a fixed seed.

    python3 docs/content/tools/lab_own_solver.py     (needs numpy)

Writes houses.csv and new.csv, the learner's, and other-houses.csv and other-new.csv, the second set a check also runs on:
other houses, prices about a third higher, and one more locality. new.csv is houses of the same city without their price,
which is kept in answers.csv (answers-other.csv for the second set). In both sets the price is a product, not a sum: a
rate of the locality, times the built area to a power that is the locality's own, times the plot, the road and the rest,
times the luck of the deal. So prices are skewed, their errors grow with the price, and a model of the log of the price,
with logs of the areas and a slope for each locality, comes closest. Built area and plot nearly always grow together.
Run again, it writes the same bytes.
"""
import numpy as np
from lab_table import folder, write

OUT = folder("own-solver")
# How many of 100 houses; the rate; how fast the price grows with the built area; usual plot; usual km to the centre.
PLACES = [("Civil Lines", 7, 1.75, 1.00, 215, 2.2), ("Jagatpura", 18, 0.86, 0.45, 130, 11.5), ("Jhotwara", 13, 0.80, 0.30, 120, 8.5), ("Malviya Nagar", 17, 1.32, 0.80, 165, 7.0), ("Mansarovar", 21, 1.12, 0.60, 145, 8.0), ("Sanganer", 11, 0.70, 0.22, 125, 13.5), ("Vaishali Nagar", 13, 1.28, 0.90, 175, 6.0)]
OTHER = [("Civil Lines", 8, 2.35, 1.05, 215, 2.4), ("Jagatpura", 16, 1.15, 0.45, 125, 11.0), ("Jhotwara", 11, 1.04, 0.30, 115, 8.8), ("Malviya Nagar", 15, 1.78, 0.80, 160, 7.2), ("Mansarovar", 16, 1.50, 0.60, 140, 8.3), ("Sanganer", 9, 0.92, 0.24, 120, 13.0), ("Sirsi Road", 13, 0.98, 0.34, 135, 12.0), ("Vaishali Nagar", 12, 1.72, 0.90, 170, 6.2)]


def write_answers(path, values):
    path.write_bytes(("\n".join(map(str, values)) + "\n").encode())


def houses(seed, count, places, scale, luck, spread):
    r = np.random.default_rng(seed)
    share = np.array([p[1] for p in places], float)
    which = r.choice(len(places), count, p=share / share.sum())
    rate, power, plot0, km0 = (np.array([p[i] for p in places], float)[which] for i in (2, 3, 4, 5))
    plot = np.clip(plot0 * r.lognormal(0, spread, count), 50, 480)
    built = np.clip(plot * 11.5 * r.lognormal(0, 0.075, count), 450, None)
    bedrooms = np.clip((built / 620 + 0.6 + r.normal(0, 0.6, count)).round(), 1, 9).astype(int)
    bathrooms = np.clip((0.75 * bedrooms + r.normal(0.2, 0.6, count)).round(), 1, 8).astype(int)
    age = np.clip(r.gamma(1.8, 7.5, count), 0, 60).round().astype(int)
    road = r.choice([15, 20, 30, 40, 60, 80], count, p=[0.1, 0.24, 0.33, 0.19, 0.1, 0.04])
    km = np.clip(km0 * r.lognormal(0, 0.16, count), 0.5, 25).round(1)
    corner = (r.random(count) < 0.14).astype(int)
    log_price = (np.log(scale * rate) + power * np.log(built / 1_600) + 0.30 * np.log(plot / 140) + 0.13 * np.log(road / 30)
                 - 0.011 * age - 0.016 * (km - km0) + 0.035 * (bathrooms - 2) + 0.07 * corner + r.normal(0, luck, count))
    price = np.exp(log_price).round(1)
    name = np.array([p[0] for p in places])[which]
    return [(first, name[i], int(built[i].round()), int(plot[i].round()), bedrooms[i], bathrooms[i], age[i], road[i], km[i], corner[i], price[i]) for i, first in enumerate(range(2_001, 2_001 + count))]


if __name__ == "__main__":
    head = ["house", "locality", "built", "plot", "bedrooms", "bathrooms", "age", "road", "km", "corner", "price"]
    for known, unknown, answers, seed, count, new, places, scale, luck, spread in (("houses.csv", "new.csv", "answers.csv", 107, 1_500, 400, PLACES, 80, 0.13, 0.42), ("other-houses.csv", "other-new.csv", "answers-other.csv", 189, 1_400, 380, OTHER, 78, 0.09, 0.38)):
        rows = houses(seed, count + new, places, scale, luck, spread)
        write(OUT / known, head, rows[:count])
        write(OUT / unknown, head[:-1], [x[:-1] for x in rows[count:]])
        write_answers(OUT / answers, [x[-1] for x in rows[count:]])
        print(known, count, "rows,", unknown, new, "rows")
