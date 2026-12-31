"""The table of the lab "Chai stalls" (content/labs/chai-stalls): sales we made up, from a fixed seed.

    python3 docs/content/tools/lab_chai_stalls.py     (needs numpy)

Writes sales.csv, the learner's, and other.csv, the second one a check also runs on: other sales, two stalls and one drink
more. One row is one drink at one stall on one day. In both, the stall that sells the most cups is not the one that earns
the most, and the small stalls are the dear ones: the mean of the stalls' prices is far above what a cup really brings.
Run again, it writes the same bytes.
"""
import datetime

import numpy as np
from lab_table import folder, write

DRINKS = {"Cutting chai": 9, "Masala chai": 14, "Ginger chai": 15, "Lemon tea": 13, "Filter coffee": 20, "Badam milk": 30}
# Of each stall: where it stands, cups on a usual day, how dear it is, and how much each drink is asked for (0: not sold).
STALLS = {
    "Main Gate": ("Campus", 330, 1.0, (10, 5, 4, 2, 1.4, 0)),
    "Hostel Lane": ("Campus", 190, 1.0, (8, 6, 5, 1, 2, 0.8)),
    "Library Steps": ("Campus", 120, 1.15, (4, 5, 4, 3, 4.5, 0)),
    "Metro Exit": ("Metro", 270, 1.45, (3, 6, 3, 1, 7.5, 0.7)),
    "Ticket Hall": ("Metro", 95, 1.6, (2, 4, 1.5, 2, 5, 0.6)),
    "Fruit Market": ("Market", 150, 0.9, (9, 5, 6, 1.5, 0.8, 0)),
    "Old Bazaar": ("Market", 105, 1.1, (4, 6, 3, 1, 1, 1.6)),
    "Lake View": ("Market", 38, 2.6, (0, 4, 4.6, 3, 5.4, 2)),
}
OTHER = {
    **{name: (place, cups * 0.9, dear, likes) for name, (place, cups, dear, likes) in STALLS.items()},
    "Sports Ground": ("Campus", 80, 1.0, (4, 3, 2, 7, 1, 1)),
    "Bus Stand": ("Bus stand", 160, 1.1, (9, 5, 3, 1, 3, 0)),
}
# Monday to Sunday, by place: students are away on Sunday, the market fills at the end of the week.
WEEK = {"Campus": (1.05, 1.1, 1.1, 1.05, 1, 0.55, 0), "Metro": (1.1, 1.1, 1.05, 1.1, 1.15, 0.7, 0.5), "Market": (0.8, 0.8, 0.85, 0.9, 1, 1.35, 1.5), "Bus stand": (1, 1, 1, 1, 1.2, 1.1, 0.9)}


def sales(seed, first, days, stalls, drinks):
    r = np.random.default_rng(seed)
    rows = []
    for d in range(days):
        date = first + datetime.timedelta(days=d)
        rain = r.random() < 0.25
        for stall, (place, cups, dear, likes) in stalls.items():
            # Closed on some days: a holiday, a wedding at home.
            if WEEK[place][date.weekday()] == 0 or r.random() < 0.04:
                continue
            day = cups * WEEK[place][date.weekday()] * (1.12 if rain else 1) * r.normal(1, 0.1)
            for (drink, price), like in zip(drinks.items(), (*likes, 1.5)):
                sold = r.poisson(day * like / sum(likes) * r.uniform(0.8, 1.2))
                if sold:
                    rows.append((date.isoformat(), stall, place, drink, sold, sold * round(price * dear)))
    return rows


if __name__ == "__main__":
    out = folder("chai-stalls")
    for name, seed, first, days, stalls, drinks in (
        ("sales.csv", 11, datetime.date(2025, 8, 1), 92, STALLS, DRINKS),
        ("other.csv", 47, datetime.date(2025, 11, 3), 48, OTHER, {**DRINKS, "Turmeric milk": 25}),
    ):
        made = sales(seed, first, days, stalls, drinks)
        write(out / name, ["date", "stall", "place", "drink", "cups", "rupees"], made)
        print(name, len(made), "rows")
