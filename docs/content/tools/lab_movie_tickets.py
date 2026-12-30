"""The tables of the lab "Movie tickets" (content/labs/movie-tickets): bookings we made up, from a fixed seed.

    python3 docs/content/tools/lab_movie_tickets.py     (needs numpy)

Writes shows.csv and bookings.csv, the learner's, and other-shows.csv and other-bookings.csv, the second pair a check
also runs on: other bookings, one hall more, one film more and one more way to book. In both, some bookings have no
channel, most have no rating, and the film that earns most is not the same in every hall. In the second pair one film
earns in Akola exactly what the best one earns in Bhandara (36,290), which the lab leans on. Run again, it writes the
same bytes.
"""
import datetime

import numpy as np

from lab_table import folder, write

# The hall, the price of a seat, how full it is.
HALLS = [("Nagpur", 150, 1.7), ("Amravati", 120, 1.2), ("Akola", 110, 1.0), ("Wardha", 100, 0.75), ("Bhandara", 90, 0.6)]
# How well each film goes, and the halls where it goes better or worse than elsewhere.
FILMS = [
    ("Nani Ka Radio", 1.25, {"Akola": 0.8}), ("Lal Scooter", 1.1, {"Nagpur": 1.6}), ("Ek Kilo Aam", 0.9, {"Akola": 1.8, "Nagpur": 0.8}),
    ("Platform Nau", 0.75, {"Bhandara": 2.3}), ("Chai Ke Baad", 0.55, {}),
]
CHANNELS = [("app", 0.44), ("counter", 0.37), ("phone", 0.19)]


def tables(seed, weeks, crowd, halls, films, channels):
    r = np.random.default_rng(seed)
    shows, bookings = [], []
    for week in range(weeks):
        for hall, price, full in halls:
            # Two films run in a week, one in the afternoon and one in the evening.
            first = (week + [h[0] for h in halls].index(hall)) % len(films)
            for d in range(7):
                day = datetime.date(2025, 5, 2) + datetime.timedelta(days=7 * week + d)
                for slot, clock in enumerate(("15:00", "19:00")):
                    name, pull, taste = films[(first + slot * 2) % len(films)]
                    shows.append((f"{day.isoformat()} {clock}", hall, name))
                    want = crowd * full * pull * taste.get(hall, 1) * (1.35 if slot else 0.75) * (1.6 if d in (1, 2) else 1)
                    for _ in range(int(r.poisson(want))):
                        channel = r.choice([c for c, _ in channels], p=np.array([s for _, s in channels]) / sum(s for _, s in channels))
                        seats = int(min(1 + r.poisson(1.7 if channel != "counter" else 2.1), 10))
                        # At Akola the counter is run by hand, and often nobody wrote how the booking came.
                        blank = r.random() < (0.34 if hall == "Akola" else 0.07)
                        rating = "" if r.random() > 0.27 else int(np.clip(round(r.normal(3.3 + 0.6 * pull, 1.0)), 1, 5))
                        bookings.append((len(shows), seats, seats * (price + 20 * slot), "" if blank else channel, rating))
    ids = r.permutation(len(bookings))
    return [(f"S{i + 1:03d}", *row) for i, row in enumerate(shows)], [(i + 1, f"S{bookings[k][0]:03d}", *bookings[k][1:]) for i, k in enumerate(ids)]


if __name__ == "__main__":
    out = folder("movie-tickets")
    for before, made in (
        ("", tables(41, 8, 9.5, HALLS, FILMS, CHANNELS)),
        ("other-", tables(42, 6, 7.0, HALLS + [("Yavatmal", 95, 0.8)], FILMS + [("Teen Chaabi", 1.0, {"Wardha": 1.9})], CHANNELS + [("website", 0.15)])),
    ):
        write(out / f"{before}shows.csv", ["show_id", "starts", "hall", "film"], made[0])
        write(out / f"{before}bookings.csv", ["booking_id", "show_id", "seats", "paid", "channel", "rating"], made[1])
        print(f"{before}shows.csv", len(made[0]), "rows,", f"{before}bookings.csv", len(made[1]), "rows")
