# Args: seed suppliers. Complaints (some open), contracts around the window and renewals (some drafts).
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
heads = ["Asha", "Bose", "Chawla", "Dev", "Eshan", "Farah", "Gupta", "Hari"]
tails = ["Tyres", "Glass", "Forge", "Seals"]
ids = rng.sample(range(1, 4 * n), n)
dates = ["2028-01-31", "2028-02-01", "2028-02-14", "2028-02-29", "2028-03-31", "2028-04-01", "2028-07-15", "2027-12-31"]


def put(table, rows):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")


put("suppliers", [f"({i}, '{rng.choice(heads)} {rng.choice(tails)}')" for i in ids])
complaints, contracts, renewals = [], [], []
for i in ids:
    for _ in range(rng.choice([0, 0, 1, 1, 3])):
        closed = "NULL" if rng.random() < 0.25 else "'2028-01-20'"
        complaints.append(f"({len(complaints) + 1}, {i}, '2028-01-0{rng.randint(1, 9)}', {closed})")
    for _ in range(rng.choice([0, 1, 1, 2, 3])):
        cid = 1000 + len(contracts)
        end = "NULL" if rng.random() < 0.1 else f"'{rng.choice(dates)}'"
        contracts.append(f"({cid}, {i}, {end})")
        for _ in range(rng.choice([0, 0, 1, 1, 2])):
            signed = "NULL" if rng.random() < 0.35 else "'2028-01-25'"
            renewals.append(f"({len(renewals) + 1}, {cid}, {signed})")
put("complaints", complaints)
put("contracts", contracts)
put("renewals", renewals)
