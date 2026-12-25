# Args: seed orders.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
orders, receipts, invoices = [], [], []
for po in range(1, n + 1):
    orders.append(f"({po}, {rng.randint(1, 30)})")
    lots = [rng.choice([0, 10, 10, 20, 25, 50]) for _ in range(rng.choice([0, 1, 1, 2, 3]))]
    for q in lots:
        receipts.append(f"({len(receipts) + 1}, {po}, {q})")
    total = sum(lots)
    parts = rng.choice([0, 1, 1, 2, 3])
    bill = total + rng.choice([0, 0, 0, 5, 10, -10])
    for k in range(parts):
        q = bill // parts + (bill % parts if k == 0 else 0)
        invoices.append(f"({len(invoices) + 1}, {po}, {'NULL' if rng.random() < 0.05 else q})")
    if rng.random() < 0.08:
        invoices.append(f"({len(invoices) + 1}, {po}, -5)")
for table, rows in (("purchase_orders", orders), ("receipts", receipts), ("invoices", invoices)):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
