# Args: seed learners months. Prints INSERTs; some rows have 0 or NULL minutes, one month is a holiday.
import random
import sys

seed, learners, months = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
i = 0
for learner in range(1, learners + 1):
    start = rng.randrange(months - 1)
    for k in range(start, months):
        if k == 7 or rng.random() < 0.4:
            continue
        for _ in range(rng.randint(1, 3)):
            i += 1
            y, m = divmod(k + 8, 12)
            mins = rng.choice(['15', '30', '45', '60', '20', '0', 'NULL'])
            rows.append(f"({i}, {learner}, '{2025 + y}-{m + 1:02d}-{rng.randint(1, 28):02d}', {mins})")
for i in range(0, len(rows), 250):
    print("INSERT INTO study_log VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
