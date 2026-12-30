"""The tables of the lab "Metro rides" (content/labs/metro-rides): riders we made up, from a fixed seed.

    python3 docs/content/tools/lab_metro_rides.py     (needs numpy)

Writes rides.csv and holidays.csv, the learner's, and other-rides.csv and other-holidays.csv, the second pair a check also
runs on. The learner's year begins on a Saturday and ends on one, so its first and its last week are cut. The second year
begins on a Monday, so only its last week is cut; its February has 29 days, it has one station more, and a holiday on its
first day, with no week before it. In the learner's, 1 January is a week after Christmas. It must not begin in May: that
is a short and a long name of a month at once, and pandas would guess the wrong format. Run again, it writes the same bytes.
"""
import datetime

import numpy as np

from lab_table import folder, write

OUT = folder("metro-rides")
# How many ride on a plain working day, and how much of that is left on a Saturday and on a Sunday.
STATIONS = [
    ("Clock Tower", 24_800, 0.93, 0.74), ("Railway Junction", 31_500, 0.90, 0.80), ("University", 15_200, 0.62, 0.30), ("Tech Gate", 21_400, 0.55, 0.27),
    ("Cotton Market", 13_600, 1.12, 0.71), ("Lake View", 8_900, 0.96, 1.05), ("Civil Lines", 11_300, 0.64, 0.41), ("Old Stadium", 6_200, 0.90, 0.86),
]
OTHER = STATIONS + [("Airport", 9_700, 0.98, 0.95)]
# January to December: colleges and courts are closed in May and June.
MONTHS = [1.05, 0.98, 1.02, 1.01, 0.925, 0.965, 1.00, 1.03, 1.05, 1.07, 1.09, 1.05]
WORKING = [1.0, 1.02, 1.03, 1.02, 1.05]
# How much of a working day is left on each holiday. On a Sunday a festival changes little.
HOLIDAYS = [
    ("2025-03-14", "Holi", 0.42), ("2025-03-31", "Eid", 0.61), ("2025-04-06", "Ram Navami", 0.97), ("2025-04-14", "Ambedkar Jayanti", 0.68), ("2025-08-15", "Independence Day", 0.66),
    ("2025-08-27", "Ganesh Chaturthi", 0.71), ("2025-10-02", "Gandhi Jayanti", 0.63), ("2025-10-20", "Diwali", 0.45), ("2025-11-05", "Guru Nanak Jayanti", 0.72),
    ("2025-12-25", "Christmas", 0.67), ("2026-01-01", "New Year's Day", 0.69), ("2026-01-26", "Republic Day", 0.64), ("2026-02-15", "Maha Shivaratri", 0.96),
]
OTHER_HOLIDAYS = [
    ("2024-01-01", "New Year's Day", 0.69), ("2024-01-26", "Republic Day", 0.63), ("2024-03-25", "Holi", 0.41), ("2024-04-11", "Eid", 0.62), ("2024-04-21", "Mahavir Jayanti", 0.97),
    ("2024-05-23", "Buddha Purnima", 0.74), ("2024-06-17", "Bakrid", 0.64), ("2024-08-15", "Independence Day", 0.65), ("2024-08-26", "Janmashtami", 0.72), ("2024-09-07", "Ganesh Chaturthi", 0.80),
    ("2024-10-02", "Gandhi Jayanti", 0.62), ("2024-10-12", "Dussehra", 0.68), ("2024-11-01", "Diwali", 0.44), ("2024-11-15", "Guru Nanak Jayanti", 0.71), ("2024-12-25", "Christmas", 0.66),
]


def rides(seed, first, days, stations, holidays):
    r = np.random.default_rng(seed)
    off = {d: left for d, _, left in holidays}
    rows = []
    for n in range(days):
        day = first + datetime.timedelta(days=n)
        # A wet or a hot day keeps the whole city at home; the line grows a little all year.
        city = MONTHS[day.month - 1] * (1 + 0.03 * n / days) * float(np.exp(r.normal(0, 0.022))) * (0.9 if r.random() < 0.03 else 1)
        for name, base, sat, sun in stations:
            week = [*WORKING, sat, sun][day.weekday()]
            few = off.get(day.isoformat(), 1)
            rows.append((day.strftime("%d-%b-%Y"), name, int(round(base * city * week * few * float(np.exp(r.normal(0, 0.05)))))))
    return rows


if __name__ == "__main__":
    for before, seed, first, days, stations, holidays in (("", 41, datetime.date(2025, 3, 1), 365, STATIONS, HOLIDAYS), ("other-", 87, datetime.date(2024, 1, 1), 366, OTHER, OTHER_HOLIDAYS)):
        made = rides(seed, first, days, stations, holidays)
        write(OUT / f"{before}rides.csv", ["day", "station", "riders"], made)
        write(OUT / f"{before}holidays.csv", ["day", "holiday"], [h[:2] for h in holidays])
        print(f"{before}rides.csv", len(made), "rows")
