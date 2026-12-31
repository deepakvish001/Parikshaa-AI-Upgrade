"""The table of the lab "From install to first order" (content/labs/first-orders): what the new users of a food app that
we made up did in it, from a fixed seed.

    python3 docs/content/tools/lab_first_orders.py     (needs numpy)

Writes events.csv, the learner's, and other.csv, the second table a check also runs on: other weeks, other users, one more
kind of event (review), one young week where the learner's has two, and rows that do not stand in the order of time. In
both, some search or order as a guest before they sign up, some install twice, and from one week on the first order is
cheaper: more people order within 7 days, and fewer come back. Run again, it writes the same bytes.
"""
import datetime

import numpy as np

from lab_table import folder, write

OUT = folder("first-orders")
HOURS = np.array([0.6, 0.3, 0.1, 0.1, 0.1, 0.3, 0.8, 1.6, 2.4, 2.4, 2.6, 4, 6, 6, 4, 3, 3, 3.6, 5, 7.4, 8.6, 7, 4, 1.8])
MINUTE, DAY = 60, 86_400


def events(seed, start, days, sizes, offer_from, reviews):
    r = np.random.default_rng(seed)
    end = days * DAY
    out, user = [], 0
    installs = []
    for week, size in enumerate(sizes):
        open_days = min(7, days - 7 * week)
        use = np.array([0.9, 0.8, 0.9, 1, 1.3, 1.6, 1.5])[:open_days]
        for _ in range(size):
            day = 7 * week + int(r.choice(open_days, p=use / use.sum()))
            installs.append((day * DAY + int(r.choice(24, p=HOURS / HOURS.sum())) * 3600 + int(r.integers(0, 3600)), week >= offer_from))
    for t0, offer in sorted(installs):
        user += 1
        mine = {t0: "install"}

        def note(at, kind):
            at = int(at)
            while at in mine:
                at += 1
            mine[at] = kind
            return at

        soon = lambda share, mean_days: r.integers(20, 15 * MINUTE) if r.random() < share else r.exponential(mean_days) * DAY + 30 * MINUTE
        now, ordered = t0, False
        if r.random() < 0.33:
            now = note(now + r.integers(15, 6 * MINUTE), "search")
            if r.random() < 0.09:
                # A guest who orders before there is an account.
                if r.random() < 0.6:
                    now = note(now + r.integers(60, 9 * MINUTE), "cart")
                now = note(now + r.integers(60, 9 * MINUTE), "order")
        if r.random() < 0.68:
            now = note(now + soon(0.8, 1.6), "signup")
            if r.random() < 0.86:
                now = note(now + soon(0.6, 1.2), "search")
                for _ in range(int(r.geometric(0.6)) - 1):
                    now = note(now + soon(0.8, 1.0), "search")
                if r.random() < (0.74 if offer else 0.52):
                    now = note(now + soon(0.5, 1.4), "cart")
                    if r.random() < (0.84 if offer else 0.62):
                        now = note(now + soon(0.25, 2.3), "order")
                        ordered = True
                elif r.random() < 0.05:
                    # One tap on the front page orders with no cart.
                    now = note(now + soon(0.7, 1.4), "order")
            elif r.random() < 0.12:
                now = note(now + soon(0.7, 1.4), "cart")
        if r.random() < 0.04:
            note(t0 + r.uniform(1, 20) * DAY, "install")
        stay = (0.24 if ordered else 0.13) if offer else (0.68 if ordered else 0.23)
        for later in range(1, 7):
            if r.random() < stay * 0.86 ** (later - 1):
                for _ in range(int(r.integers(1, 3))):
                    at = note(t0 + (7 * later + r.uniform(0.01, 6.9)) * DAY, "open")
                    if r.random() < 0.4:
                        at = note(at + r.integers(20, 5 * MINUTE), "search")
                        if r.random() < 0.45 and ordered:
                            at = note(at + r.integers(40, 5 * MINUTE), "cart")
                            at = note(at + r.integers(40, 5 * MINUTE), "order")
                            if reviews and r.random() < 0.3:
                                note(at + r.integers(2, 20) * 3600, "review")
        out += [(at, user, kind) for at, kind in mine.items() if at < end]
    out.sort()
    zero = datetime.datetime.combine(start, datetime.time())
    return [(f"U{u:04d}", kind, (zero + datetime.timedelta(seconds=at)).strftime("%Y-%m-%d %H:%M:%S")) for at, u, kind in out], r


if __name__ == "__main__":
    for file, seed, start, days, sizes, offer_from, reviews in (
        ("events.csv", 5519, datetime.date(2025, 7, 7), 73, [104, 118, 97, 126, 111, 143, 152, 138, 129, 134, 41], 5, False),
        ("other.csv", 9150, datetime.date(2025, 10, 6), 56, [68, 74, 61, 83, 88, 79, 72, 70], 4, True),
    ):
        rows, r = events(seed, start, days, sizes, offer_from, reviews)
        if file == "other.csv":
            rows = [rows[i] for i in r.permutation(len(rows))]
        write(OUT / file, ["user_id", "event", "at"], rows)
        print(file, len(rows), "rows")
