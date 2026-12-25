# Args: seed accounts. Small clusters that share phones, devices and cards, ids shuffled so chains go up and down.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
ids = rng.sample(range(1, 10 * n), n)
accounts = [f"({a}, 'User {a}', '2026-{rng.randint(1, 11):02d}-{rng.randint(1, 28):02d}')" for a in ids]
rows = []
i = cluster = 0
while i < n:
    size = rng.choice([1, 1, 1, 2, 3, 4, 6, 12])
    group = ids[i:i + size]
    i += len(group)
    cluster += 1
    for k in range(1, len(group)):
        kind = rng.choice(['phone', 'device', 'card'])
        value = f'{kind[0]}{cluster}-{k}'
        rows.append(f"({group[k - 1]}, '{kind}', '{value}')")
        rows.append(f"({group[k]}, '{kind}', '{value}')")
    for a in group:
        r = rng.random()
        if r < 0.15:
            rows.append(f"({a}, 'card', NULL)")
        elif r < 0.35:
            rows.append(f"({a}, 'phone', 'own-{a}')")
        elif r < 0.45:
            rows.append(f"({a}, 'device', 'p{cluster}-own')")
rows += rng.sample(rows, len(rows) // 20)
rng.shuffle(rows)
for name, data in (('accounts', accounts), ('account_identifiers', rows)):
    for i in range(0, len(data), 250):
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(data[i:i + 250]) + ";")
