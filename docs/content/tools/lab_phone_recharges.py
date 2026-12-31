"""The table of the lab "Phone recharges" (content/labs/phone-recharges): recharges we made up, from a fixed seed.

    python3 docs/content/tools/lab_phone_recharges.py     (needs numpy)

Writes recharges.csv, the learner's, and other.csv, the second one a check also runs on: other recharges, one phone
company more, two plans more and one way to pay more. In both, no two recharges have the same minute, the shop is closed
on 15 August, some recharges have no number from the company, and most of those are from one evening. Run again, it
writes the same bytes.
"""
import datetime

import numpy as np

from lab_table import folder, write

# The plan, its price, how much it is asked for.
PLANS = [
    ("Talktime 50", 50, 7), ("Talktime 100", 100, 5), ("Data 2GB", 29, 10), ("Data 6GB", 69, 8), ("Data 12GB", 129, 5), ("Night Data 10GB", 99, 4),
    ("Calls 28 days", 179, 8), ("Calls 35 days", 199, 7), ("Calls and Data 24 days", 249, 14), ("Calls and Data 28 days", 299, 17),
    ("Calls and Data 56 days", 579, 8), ("Calls and Data 84 days", 799, 6), ("Calls and Data 1 year", 2899, 1),
]
MORE = [("Data 25GB", 219, 6), ("Calls and Data 42 days", 449, 7)]
COMPANIES = [("Tarang", 42), ("Saathi", 27), ("Vaani", 19), ("Dhwani", 12)]
PAY = [("upi", 56), ("cash", 33), ("later", 11)]
NAMES = "Aarti Abdul Anita Arjun Bablu Bharti Chetan Deepa Dinesh Farida Geeta Gopal Harish Imran Jyoti Kailash Kavita Lata Mahesh Manju Mohan Nafisa Naresh Pooja Prakash Radha Rakesh Ramesh Rehana Santosh Seema Shabana Suresh Sunita Usha Vijay".split()


def pick(r, choices, count):
    share = np.array([c[-1] for c in choices], float)
    return [choices[i] for i in r.choice(len(choices), count, p=share / share.sum())]


def recharges(seed, mean, plans, companies, pay, bad):
    """bad: the evening on which the numbers of Tarang did not come."""
    r = np.random.default_rng(seed)
    rows = []
    for d in range(92):
        day = datetime.date(2025, 7, 1) + datetime.timedelta(days=d)
        if (day.month, day.day) == (8, 15):
            continue
        # Wages come in the first week, and the shop is fuller on a Sunday.
        busy = mean * (1.35 if day.day <= 7 else 1) * (1.4 if day.weekday() == 6 else 1)
        count = int(r.poisson(busy)) if day != bad else int(mean * 2.1)
        hours = np.array([0.5, 0.8, 1, 1, 0.8, 0.5, 0.6, 1, 1.5, 1.8, 1.6, 1])
        minutes = np.sort(r.choice(720, count, replace=False, p=np.repeat(hours, 60) / hours.sum() / 60))
        for m, plan, company, way, who, last, luck in zip(minutes, pick(r, plans, count), pick(r, companies, count), pick(r, pay, count), r.choice(NAMES, count), r.choice(list("ABDGJKMNPRSTVY"), count), r.random(count)):
            at = datetime.datetime.combine(day, datetime.time(9)) + datetime.timedelta(minutes=int(m))
            lost = luck < (0.9 if day == bad and company[0] == "Tarang" and at.hour >= 16 else 0.012)
            rows.append((at.strftime("%Y-%m-%d %H:%M"), f"{who} {last}", company[0], plan[0], plan[1], way[0], "" if lost else f"R{r.integers(10_000, 100_000)}"))
    return [(i + 1, *row) for i, row in enumerate(rows)]


if __name__ == "__main__":
    out = folder("phone-recharges")
    head = ["recharge_id", "sold_at", "customer", "company", "plan", "amount", "paid_by", "ref_no"]
    for name, made in (
        ("recharges", recharges(71, 26, PLANS, COMPANIES, PAY, datetime.date(2025, 9, 14))),
        ("other", recharges(72, 15, PLANS + MORE, COMPANIES + [("Goonj", 15)], PAY + [("card", 9)], datetime.date(2025, 7, 27))),
    ):
        write(out / f"{name}.csv", head, made)
        print(f"{name}.csv", len(made), "rows")
