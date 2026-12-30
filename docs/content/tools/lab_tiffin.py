"""The tables of the lab "Tiffin orders" (content/labs/tiffin-orders): orders we made up, from a fixed seed.

    python3 docs/content/tools/lab_tiffin.py     (needs numpy)

Writes orders.csv, the learner's, and other.csv, the second table a check also runs on: other rows, and one area more.
Both are as messy as each other, in the same five ways: an order sent twice, an area typed in any way, money as words,
days written day first, and a slip of the finger in the plates. Run again, it writes the same bytes.
"""
import csv
import datetime
import io
import pathlib

import numpy as np

OUT = pathlib.Path(__file__).resolve().parents[3] / "content" / "labs" / "tiffin-orders"
AREAS = [("Kothrud", 0.2), ("Baner", 0.17), ("Aundh", 0.14), ("Hadapsar", 0.13), ("Viman Nagar", 0.12), ("Karve Nagar", 0.1), ("Wakad", 0.08), ("Kharadi", 0.06)]
DISHES = [("Veg thali", 120, 0.4), ("Poha", 45, 0.2), ("Paneer thali", 165, 0.18), ("Misal pav", 80, 0.14), ("Curd rice", 70, 0.08)]
# Monday first. Offices order on weekdays, and most of all before the weekend.
DAYS = np.array([1.0, 1.05, 1.1, 1.15, 1.45, 0.7, 0.45])


def typed(r, name):
    """An area as people type it."""
    way = r.random()
    text = name if way < 0.55 else name.lower() if way < 0.78 else name.upper() if way < 0.9 else name
    return f" {text}" if 0.86 < way < 0.94 else f"{text} " if way >= 0.94 or 0.7 < way < 0.76 else text


def rupees(n):
    """120 as ₹120, 1980 as ₹1,980."""
    return f"₹{n:,}"


def orders(seed, count, more=(), first=1):
    r = np.random.default_rng(seed)
    areas = AREAS + list(more)
    share = np.array([w for _, w in areas]) / sum(w for _, w in areas)
    days = [datetime.date(2025, 1, 1) + datetime.timedelta(d) for d in range(181)]
    busy = np.array([DAYS[d.weekday()] for d in days])
    when = np.sort(r.choice(len(days), count, p=busy / busy.sum()))
    rows = []
    for i, d in enumerate(when):
        area = areas[r.choice(len(areas), p=share)][0]
        dish, price, _ = DISHES[r.choice(len(DISHES), p=[w for *_, w in DISHES])]
        plates = int(np.clip(r.geometric(0.22), 1, 40))
        row = [f"T{first + i:05d}", days[d].strftime("%d-%m-%Y"), typed(r, area), dish, plates, rupees(plates * price)]
        slip = r.random()
        if slip < 0.006:
            row[4] = 0
        elif slip < 0.011:
            # Two keys for one: 4 plates become 440.
            row[4] = plates * 110
        rows.append(row)
        # The app sent it again: the same order, its area typed by someone else.
        if r.random() < 0.035:
            again = [*row]
            again[2] = typed(r, area)
            rows.append(again)
    return rows


def written(rows):
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\n")
    w.writerow(["order_id", "ordered_on", "area", "dish", "plates", "amount"])
    w.writerows(rows)
    return out.getvalue().encode()


if __name__ == "__main__":
    for name, rows in (("orders.csv", orders(11, 8_000)), ("other.csv", orders(64, 2_500, [("Pashan", 0.09)], first=20_001))):
        (OUT / name).write_bytes(written(rows))
        print(name, len(rows), "rows")
