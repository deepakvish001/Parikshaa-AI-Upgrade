# Args: seed tours guides. Prints INSERTs: some tours need nothing, skills repeat and some results are awaited.
import random
import sys

seed, nt, ng = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
langs = ["English", "French", "German", "Japanese", "Spanish"]
tours = [f"({t}, 'Tour {t}')" for t in range(1, nt + 1)]
needs = []
for t in range(1, nt + 1):
    if t % 7 == 0:
        continue
    for lang in rng.sample(langs, rng.choice([1, 2, 2, 3])):
        needs.append(f"({t}, '{lang}', {rng.randint(1, 4)})")
        if rng.random() < 0.15:
            needs.append(f"({t}, '{lang}', {rng.randint(1, 5)})")
guides = [f"({g}, 'Guide {g}')" for g in range(1, ng + 1)]
skills = []
for g in range(1, ng + 1):
    for lang in rng.sample(langs, rng.randint(1, 5)):
        for _ in range(rng.choice([1, 1, 1, 2, 3])):
            level = "NULL" if rng.random() < 0.1 else str(rng.randint(1, 5))
            skills.append(f"({g}, '{lang}', {level})")
for table, rows in [("tours", tours), ("tour_needs", needs), ("guides", guides), ("guide_skills", skills)]:
    print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows) + ";")
