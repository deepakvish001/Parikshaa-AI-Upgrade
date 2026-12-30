"""The tables of the lab "The ticket counter" (content/labs/ticket-counter): people and random numbers we made up, from fixed seeds.

    python3 docs/content/tools/lab_ticket_counter.py     (needs numpy)

Writes people.csv, each person's gap and time at the window as a clerk noted them, and draws.csv, a grid of our random
numbers written row by row: one row for each person of each day to be simulated. other-people.csv and other-draws.csv are
the second pair a check also runs on: a quieter counter, one kind of work more, fewer days, and fewer people in each.
In both, gaps are short far more often than long, and some times at the window were not noted. Run again, it writes the
same bytes.
"""
import numpy as np

from lab_table import folder, write

OUT = folder("ticket-counter")
# How often each kind of work comes, and its time at the window: the least, and what is added on average, in minutes.
WORK = [("new ticket", 0.62, 1.0, 1.15), ("cancel", 0.16, 1.3, 1.3), ("enquiry", 0.22, 0.4, 0.7)]
OTHER = [("new ticket", 0.55, 1.1, 1.3), ("cancel", 0.14, 1.4, 1.5), ("enquiry", 0.19, 0.4, 0.8), ("group ticket", 0.12, 2.2, 2.0)]


def people(seed, days, work, gap):
    r = np.random.default_rng(seed)
    rows = []
    for day in range(1, days + 1):
        n = int(r.integers(42, 71))
        kinds = r.choice(len(work), n, p=[w[1] for w in work])
        gaps = r.exponential(gap, n)
        extra = r.gamma(1.8, 1 / 1.8, n)
        lost = r.random(n) < 0.02
        for i, (k, g, e, gone) in enumerate(zip(kinds, gaps, extra, lost), 1):
            rows.append((day, i, work[k][0], f"{g:.2f}", "" if gone else f"{work[k][2] + work[k][3] * e:.2f}"))
    return rows


def draws(seed, days, count):
    u = np.random.default_rng(seed).integers(0, 10_000, (days, count, 2)) / 10_000
    return [(d + 1, p + 1, f"{a:.4f}", f"{b:.4f}") for d, row in enumerate(u) for p, (a, b) in enumerate(row)]


if __name__ == "__main__":
    for before, noted, drawn in (("", people(31, 45, WORK, 2.35), draws(5, 160, 50)), ("other-", people(77, 30, OTHER, 3.1), draws(9, 80, 40))):
        write(OUT / f"{before}people.csv", ["day", "person", "work", "gap", "service"], noted)
        write(OUT / f"{before}draws.csv", ["day", "person", "u_gap", "u_service"], drawn)
        print(f"{before}people.csv", len(noted), "rows;", f"{before}draws.csv", len(drawn), "rows")
