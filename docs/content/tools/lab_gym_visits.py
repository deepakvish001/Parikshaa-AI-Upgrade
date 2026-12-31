"""The table of the lab "Gym visits" (content/labs/gym-visits): check-ins at a gym we made up, from a fixed seed.

    python3 docs/content/tools/lab_gym_visits.py     (needs numpy)

Writes visits.csv, the learner's, and other.csv, the second table a check also runs on: other members, other months,
other closed days, and rows that do not stand in the order of time. In both, some members check in twice on one day, the
gym is closed for a few days, members stay away for a week or a month, some come back and some never do: the longer
they have been away, the fewer come back. Run again, it writes the same bytes.
"""
import datetime

import numpy as np

from lab_table import folder, write

OUT = folder("gym-visits")
AREAS = ["weights", "cardio", "yoga", "pool"]
# Check-ins by the hour from 5 in the morning: before work and after it.
HOURS = np.array([3, 9, 11, 7, 4, 2, 1.5, 1, 1, 1, 2, 4, 8, 10, 8, 4, 1.5])


def visits(seed, members, start, days, closed):
    r = np.random.default_rng(seed)
    out = []
    for m in range(members):
        who = f"M{m + 1:02d}"
        # A streaky member comes again if they came yesterday; an easy-going one does not mind a day off.
        again = r.choice([r.uniform(0.86, 0.96), r.uniform(0.6, 0.82), r.uniform(0.3, 0.5)], p=[0.35, 0.4, 0.25])
        after_rest = r.uniform(0.35, 0.6)
        likes = r.dirichlet([1.2] * len(AREAS))
        day = 0 if r.random() < 0.55 else int(r.integers(1, int(days * 0.6)))
        came, back_on, first = False, 0, True
        while day < days:
            if day in closed:
                came = came and True
                day += 1
                continue
            if not first and day >= back_on and r.random() < 0.02:
                # Away: travel, exams, an injury. One in four of these never ends.
                back_on = days + 1 if r.random() < 0.26 else day + 5 + int(r.exponential(11))
            here = first or (day >= back_on and r.random() < (again if came else after_rest))
            if here:
                hour = 5 + int(r.choice(len(HOURS), p=HOURS / HOURS.sum()))
                times = [hour * 60 + int(r.integers(0, 60))]
                if r.random() < 0.13:
                    # Twice in one day: the card was held to the door again, or they came back in the evening.
                    times.append(times[0] + int(r.integers(1, 4)) if r.random() < 0.4 else min(23 * 60 - 1, times[0] + int(r.integers(180, 600))))
                for t in times:
                    at = datetime.datetime.combine(start, datetime.time()) + datetime.timedelta(days=day, minutes=t)
                    out.append((at, who, str(r.choice(AREAS, p=likes))))
            came, first = here, False
            day += 1
    out.sort()
    return [(i + 1, who, at.strftime("%Y-%m-%d %H:%M"), area) for i, (at, who, area) in enumerate(out)], r


if __name__ == "__main__":
    for file, seed, members, start, days, closed in (
        ("visits.csv", 7301, 86, datetime.date(2025, 1, 1), 151, {72, 110, 111, 112}),
        ("other.csv", 8126, 45, datetime.date(2025, 6, 9), 108, {41, 79, 80}),
    ):
        rows, r = visits(seed, members, start, days, closed)
        if file == "other.csv":
            rows = [rows[i] for i in r.permutation(len(rows))]
        write(OUT / file, ["visit_id", "member_id", "checked_in", "area"], rows)
        print(file, len(rows), "rows")
