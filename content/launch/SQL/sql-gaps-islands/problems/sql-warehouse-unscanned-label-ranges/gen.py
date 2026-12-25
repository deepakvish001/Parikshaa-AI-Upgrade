# Args: seed rolls size. Prints INSERTs: label rolls and their scans, with losses, rescans, unreadable and wrong numbers.
import random
import sys

seed, n, size = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rolls, scans = [], []
sid = 0
for r in range(1, n + 1):
    first = r * 10000
    last = first + size - 1
    rolls.append(f"({r}, 'D{rng.randint(1, 6)}', {first}, {last})")
    loss = rng.random() * 0.2
    lost_run = 0
    for no in range(first, last + 1):
        if lost_run == 0 and rng.random() < 0.01:
            lost_run = rng.randint(2, 9)
        if lost_run:
            lost_run -= 1
            continue
        if rng.random() < loss:
            continue
        for _ in range(2 if rng.random() < 0.05 else 1):
            sid += 1
            value = "NULL" if rng.random() < 0.01 else str(no if rng.random() > 0.005 else no + 5000)
            scans.append(f"({sid}, {r}, {value})")
print("INSERT INTO rolls VALUES\n" + ",\n".join(rolls) + ";")
for i in range(0, len(scans), 300):
    print("INSERT INTO scans VALUES\n" + ",\n".join(scans[i:i + 300]) + ";")
