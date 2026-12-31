"""The tables of the lab "Kirana ledger" (content/labs/kirana-ledger): a shop's credit book we made up, from a fixed seed.

    python3 docs/content/tools/lab_kirana_ledger.py     (needs numpy)

Writes ledger.csv and customers.csv, the learner's, and other-ledger.csv and other-customers.csv, the second pair a check
also runs on: other customers, another last day, one more kind of entry (discount), and rows that do not stand in the order
of entry_id. In both, many customers have two entries on one day, a few entries were written into the book some days late,
the shop was closed for some days in a row, two customers share a name, some stopped paying, some never paid, and somebody paid all of it and came no more.
Run again, it writes the same bytes.
"""
import datetime

import numpy as np

from lab_table import folder, write

OUT = folder("kirana-ledger")
FIRST = ["Sunita", "Ramesh", "Farida", "Anil", "Kavita", "Joseph", "Meena", "Imran", "Lata", "Suresh", "Geeta", "Harpreet", "Vandana", "Dinesh", "Shabana", "Prakash", "Rekha", "Mahesh"]
LAST = ["Pawar", "Shaikh", "Kale", "Dsouza", "Jadhav", "Gill", "Bhosale", "Mane", "Salunkhe", "Ansari", "Gaikwad", "Shinde", "Kulkarni"]
LANES = ["Temple Lane", "School Lane", "Well Lane", "Market Lane"]


def customers(r, count):
    names = []
    while len(names) < count - 1:
        name = f"{r.choice(FIRST)} {r.choice(LAST)}"
        if name not in names:
            names.append(name)
    # The last one has the name of the fourth: two people, one name.
    names.append(names[3])
    return [(f"C{i + 1:02d}", n, str(r.choice(LANES))) for i, n in enumerate(names)]


def book(r, people, start, days, closed, habits, discounts):
    """Every entry as (day written, time, day of the entry, customer, kind, amount)."""
    out = []
    for (who, _, _), habit in zip(people, habits):
        # How often they come, how much they take, and the day after which a stopper pays no more.
        often, size = r.uniform(0.3, 0.72), r.uniform(70, 210) * {"stops": 0.6, "never": 0.4}.get(habit, 1)
        stops = int(days * r.uniform(0.55, 0.78))
        payday = int(r.integers(2, 13))
        owed, since = 0, 0
        for day in range(days):
            if day in closed or r.random() > often or (habit == "leaves" and owed == 0 and day > stops):
                continue
            month_day = (start + datetime.timedelta(days=day)).day
            today = []
            for _ in range(2 if r.random() < 0.16 else 1):
                take = int(max(10, round(r.gamma(2.2, size / 2.2) / 5) * 5))
                today.append(("goods", take))
                owed += take
            if r.random() < 0.025:
                back = int(max(5, round(today[-1][1] * r.uniform(0.2, 0.7) / 5) * 5))
                today.append(("return", back))
                owed -= back
            since += 1
            pays = {"monthly": payday <= month_day <= payday + 7 and since > 6 and r.random() < 0.55, "leaves": since > 5 and r.random() < 0.3, "weekly": since > 3 and r.random() < 0.4, "slow": since > 9 and r.random() < 0.2, "stops": day < stops and since > 4 and r.random() < 0.3, "never": False}[habit]
            if pays and owed > 60:
                part = {"monthly": 1.0, "leaves": 1.0, "weekly": r.uniform(0.5, 0.95), "slow": r.uniform(0.3, 0.7), "stops": r.uniform(0.4, 0.8)}[habit]
                give = int(owed) if part == 1.0 else int(max(50, round(owed * part / 50) * 50))
                give = min(give, owed)
                # Half of them pay first and take goods after: the order inside a day is not always the same.
                if r.random() < 0.5 and owed - sum(a for k, a in today if k == "goods") >= give:
                    today.insert(0, ("payment", give))
                else:
                    today.append(("payment", give))
                owed -= give
                since = 0
            elif discounts and owed > 900 and r.random() < 0.05:
                off = int(round(owed * 0.05 / 5) * 5)
                today.append(("discount", off))
                owed -= off
            # A few lone entries of goods were noted on paper, and written into the book some days later.
            late = int(r.integers(1, 5)) if len(today) == 1 and today[0][0] == "goods" and r.random() < 0.035 else 0
            times = np.sort(r.integers(0, 840, len(today)))
            for minute, (kind, amount) in zip(times, today):
                out.append((min(day + late, days - 1), int(minute) if not late else 900, day, who, kind, amount))
    out.sort(key=lambda e: e[:2])
    return [(i + 1, (start + datetime.timedelta(days=d)).isoformat(), who, kind, amount) for i, (_, _, d, who, kind, amount) in enumerate(out)]


if __name__ == "__main__":
    plans = (
        ("", 4107, 44, datetime.date(2025, 1, 1), 181, {26, 72, *range(101, 111), 120, 157}, ["monthly"] * 17 + ["weekly"] * 12 + ["slow"] * 5 + ["stops"] * 6 + ["leaves"] * 2 + ["never"] * 2, False),
        ("other-", 6203, 27, datetime.date(2024, 8, 5), 128, {10, *range(86, 93), 102}, ["monthly"] * 9 + ["weekly"] * 8 + ["slow"] * 3 + ["stops"] * 4 + ["leaves"] * 1 + ["never"] * 2, True),
    )
    for before, seed, count, start, days, closed, habits, discounts in plans:
        r = np.random.default_rng(seed)
        people = customers(r, count)
        rows = book(r, people, start, days, closed, list(r.permutation(habits)), discounts)
        if before:
            rows = [rows[i] for i in r.permutation(len(rows))]
        write(OUT / f"{before}customers.csv", ["customer_id", "name", "lane"], people)
        write(OUT / f"{before}ledger.csv", ["entry_id", "entry_date", "customer_id", "kind", "amount"], rows)
        print(f"{before}ledger.csv", len(rows), "rows")
