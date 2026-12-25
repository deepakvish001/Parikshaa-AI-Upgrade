# Args: seed approvals receipts. A small set of parts and suppliers, with NULL revisions on both sides.
import random
import sys

seed, a, r = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
suppliers = range(1, 9)
parts = ["GSK-10", "BLT-08", "PIN-02", "NUT-04", "WSH-01", "SPR-02", "LID-09", "JAR-11"]
revs = [None, "A", "B", "C"]


def rev(x):
    return "NULL" if x is None else f"'{x}'"


def put(table, rows):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")


put("approved_list", [
    f"({k}, {rng.choice(suppliers)}, '{rng.choice(parts)}', {rev(rng.choice(revs))}, '{'withdrawn' if rng.random() < 0.2 else 'approved'}')"
    for k in range(1, a + 1)])
put("receipts", [
    f"({k}, {rng.choice(suppliers)}, '{rng.choice(parts)}', {rev(rng.choice(revs))}, {rng.randint(1, 900)})"
    for k in range(1, r + 1)])
