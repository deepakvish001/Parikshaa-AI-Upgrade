# Args: seed loans. Prints INSERTs for many loans.
import datetime
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for i in range(1, n + 1):
    section = rng.choice(["Art", "Fiction", "History", "Maths", "Science", "Poetry", "Travel"])
    due = datetime.date(2026, 1, 1) + datetime.timedelta(days=rng.randrange(360))
    back = due + datetime.timedelta(days=rng.choice([-9, -3, -1, 0, 0, 1, 2, 14]))
    out = section == "Travel" or rng.random() < 0.15
    returned = "NULL" if out else f"'{back.isoformat()}'"
    rows.append(f"({i}, '{section}', '{due.isoformat()}', {returned})")
for i in range(0, len(rows), 250):
    print("INSERT INTO loans VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
