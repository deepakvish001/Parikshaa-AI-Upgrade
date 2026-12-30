"""The table of the lab "Auto fares" (content/labs/auto-fares): trips we made up, from a fixed seed.

    python3 docs/content/tools/lab_auto_fares.py     (needs numpy)

Writes trips.csv, the learner's, and other.csv, the second one a check also runs on: other trips, and some longer than
any in the first. What was paid follows the lab's own fare card, and some drivers ask for more, mostly at night. No fare
lies half way between two fives, so every fair way to round gives the same. Run again, it writes the same bytes.
"""
import numpy as np

from lab_table import folder, write

OUT = folder("auto-fares")
# From five in the morning: to work, a quiet noon, the way home, and fewer in the night.
HOURS = np.array([1.5, 0.9, 0.5, 0.4, 0.8, 1.6, 2.8, 4.6, 6.6, 6.4, 4.8, 4, 4, 4, 3.8, 4.2, 5, 6.4, 7, 6.4, 5.4, 4.6, 4.2, 3])


def fare(km, wait, night):
    meter = np.maximum(16 * km + 1.5 * wait, 30)
    return np.where(night, meter * 1.5, meter)


def trips(seed, count, longest):
    r = np.random.default_rng(seed)
    hour = r.choice(24, count, p=HOURS / HOURS.sum())
    night = (hour >= 23) | (hour < 5)
    km = np.clip(np.where(r.random(count) < 0.3, r.gamma(3, 0.55, count), r.gamma(2.6, 2.5, count)) * np.where(night, 1.2, 1), 0.5, longest).round(1)
    wait = np.where(r.random(count) < 0.34, 0, r.gamma(1.7, 3, count).round()).clip(0, 40).astype(int)
    # Half way between two fives: one tenth of a kilometre more, until no trip is.
    for _ in range(20):
        off = np.abs(fare(km, wait, night) % 5 - 2.5) < 0.01
        km = np.where(off, km + 0.1, km).round(1)
    card = np.round(fare(km, wait, night) / 5) * 5
    # Who asks for more: one in fourteen by day, more than one in four at night.
    asks = r.random(count) < np.where(night, 0.27, 0.07)
    more = (np.maximum(card * r.uniform(0.12, 0.6, count), 10) / 10).round() * 10
    paid = (card + np.where(asks, more, 0)).astype(int)
    return [(i + 1, f"{k:.1f}", w, "night" if n else "day", p) for i, (k, w, n, p) in enumerate(zip(km, wait, night, paid))]


if __name__ == "__main__":
    for name, rows in (("trips.csv", trips(17, 6_200, 24)), ("other.csv", trips(64, 2_600, 38))):
        write(OUT / name, ["trip_id", "km", "wait_min", "shift", "paid"], rows)
        print(name, len(rows), "rows")
