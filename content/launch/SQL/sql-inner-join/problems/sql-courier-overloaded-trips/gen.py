# Args: seed riders days. Riders change vehicle daily; some days have no roster row or no vehicle.
import random
import sys

seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Arjun", "Farida", "Gopal", "Harpreet", "Imran", "Joseph", "Kamla", "Latha"]


def put(table, rows):
    for i in range(0, len(rows), 250):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")


put("riders", [f"({i}, '{rng.choice(names)}')" for i in range(1, n + 1)])
put("vehicles", [f"({i}, 'MH12-{1000 + i}', {rng.choice([20, 35, 60, 120])})" for i in range(1, 31)])
roster, loads = [], []
load_id = 0
for i in range(1, n + 1):
    for d in range(1, days + 1):
        day = f"2026-03-{d:02d}"
        if rng.random() < 0.9:
            vehicle = "NULL" if rng.random() < 0.07 else rng.randint(1, 30)
            roster.append(f"({i}, '{day}', {vehicle})")
        for _ in range(rng.choice([0, 0, 1, 1, 2])):
            load_id += 1
            kg = rng.choice([20, 35, 60, 120, rng.randint(1, 140)])
            loads.append(f"({load_id}, {i}, '{day}', {kg})")
put("roster", roster)
put("loads", loads)
