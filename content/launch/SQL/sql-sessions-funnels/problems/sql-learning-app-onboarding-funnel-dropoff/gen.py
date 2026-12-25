# Args: seed learners events. Prints INSERTs: noisy onboarding attempts with repeats, wrong order and session gaps.
import datetime as dt
import random
import sys

seed, learners, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
base = dt.datetime(2026, 1, 31, 20, 0, 0)
clock = {u: base + dt.timedelta(minutes=rng.randrange(900)) for u in range(1, learners + 1)}
names = ['signup', 'pick_goal', 'first_lesson', 'first_quiz', 'browse']
rows = []
for i in range(1, n + 1):
    u = rng.randint(1, learners)
    clock[u] += dt.timedelta(minutes=rng.choice([0, 1, 3, 8, 15, 29, 30, 31, 90, 600]))
    step = rng.choices(names, weights=[4, 3, 2, 2, 3])[0]
    rows.append(f"({i}, {u}, '{clock[u]:%Y-%m-%d %H:%M:%S}', '{step}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO onboarding_events VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
