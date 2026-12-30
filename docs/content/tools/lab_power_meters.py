"""The table of the lab "Power meters" (content/labs/power-meters): meter readings we made up, from a fixed seed.

    python3 docs/content/tools/lab_power_meters.py     (needs numpy)

Writes readings.csv, the learner's, and other.csv, the second one a check also runs on: other flats, one size of home more,
other hot days. One row is the units one flat used on one day. In both, some readings are below zero, some lost their
decimal point (100 times too large), some have it one place off (10 times), a few meters are stuck on one value for many
days, and on some very hot days in a row most flats really use far more. Run again, it writes the same bytes.
"""
import datetime

import numpy as np
from lab_table import folder, write

# Of each size of home: units on a cool day, how much more the summer adds, how many flats.
HOMES = {"1 BHK": (3.1, 0.75, 13), "2 BHK": (5.6, 0.95, 15), "3 BHK": (9.0, 1.9, 8)}
OTHER = {"Studio": (2.2, 0.8, 5), "1 BHK": (3.1, 0.75, 8), "2 BHK": (5.6, 0.95, 11), "3 BHK": (9.0, 1.9, 7)}


def readings(seed, first, days, homes, hot, negative, hundred, ten, stuck):
    r = np.random.default_rng(seed)
    sizes = np.concatenate([np.full(n, h, dtype=object) for h, (_, _, n) in homes.items()])
    r.shuffle(sizes)
    # Two blocks, three flats on a floor.
    flats = [f"{'AB'[i % 2]}-{i // 6 + 1}0{i // 2 % 3 + 1}" for i in range(len(sizes))]
    summer = np.clip(np.sin(np.linspace(0.3, 2.7, days)), 0, 1)
    units = np.zeros((len(flats), days))
    for i, size in enumerate(sizes):
        base, more, _ = homes[size]
        own, like = base * r.uniform(0.8, 1.25), more * r.uniform(0.8, 1.2)
        units[i] = own * (1 + like * summer) * np.clip(r.normal(1, 0.09, days), 0.75, 1.25)
        units[i, hot] = own * (1 + like) * r.uniform(1.25, 2) * r.normal(1, 0.06, len(hot))
    units = units.round(2)
    # Each reading is spoiled at most once, and none on the hot days.
    free = [(i, d) for i in range(len(flats)) for d in range(days) if d not in set(hot)]
    r.shuffle(free)
    small = [i for i, s in enumerate(sizes) if s != "3 BHK"]
    for i, n in zip(r.choice(small, len(stuck), replace=False), stuck):
        at = int(r.integers(5, hot[0] - n)) if r.random() < 0.5 else int(r.integers(hot[-1] + 2, days - n))
        value = units[i, at]
        units[i, units[i] == value] += 0.01  # no other day of the flat has the stuck value
        units[i, at : at + n] = value
        free = [f for f in free if not (f[0] == i and at <= f[1] < at + n)]
    take = iter(free)
    for _ in range(negative):
        i, d = next(take)
        units[i, d] = -units[i, d]
    for _ in range(hundred):
        i, d = next(take)
        units[i, d] = round(units[i, d] * 100, 2)
    done = 0
    while done < ten:
        i, d = next(take)
        # One place off, it still looks possible: under 120, which no flat can pass in a day.
        if units[i, d] < 11:
            units[i, d] = round(units[i, d] * 10, 2)
            done += 1
    return [(f, s, (first + datetime.timedelta(days=d)).isoformat(), f"{units[i, d]:.2f}") for d in range(days) for i, (f, s) in enumerate(zip(flats, sizes)) if r.random() > 0.004]


if __name__ == "__main__":
    out = folder("power-meters")
    for name, seed, first, days, homes, hot, *slips in (
        ("readings.csv", 8, datetime.date(2025, 3, 1), 122, HOMES, range(72, 77), 26, 38, 21, [19, 14, 11]),
        ("other.csv", 31, datetime.date(2025, 3, 15), 100, OTHER, range(50, 54), 17, 25, 13, [16, 10]),
    ):
        made = readings(seed, first, days, homes, list(hot), *slips)
        write(out / name, ["flat", "home", "day", "units"], made)
        print(name, len(made), "rows")
