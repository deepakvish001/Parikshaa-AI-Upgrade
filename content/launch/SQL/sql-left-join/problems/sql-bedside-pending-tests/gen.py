# Args: seed patients tests. Prints INSERTs: several wards, many discharged, many tests with results.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Ravi", "Sana", "Tarun", "Uma", "Vikas", "Wahida", "Yash", "Zoya"]
tests = ["CBC", "Sugar", "Urine", "X-ray", "ECG", "Sodium"]
bed = 0
rows = []
for i in range(1, n + 1):
    ward = rng.choice(["ICU", "ICU", "General", "Maternity"])
    gone = "NULL" if rng.random() < 0.6 else f"'2026-12-{rng.randint(1, 24):02d}'"
    if gone == "NULL":
        bed += 1
        number = bed
    else:
        number = rng.randint(1, max(2, bed))
    rows.append(f"({i}, '{rng.choice(names)}', '{ward}', {number}, {gone})")
print("INSERT INTO inpatients VALUES\n" + ",\n".join(rows) + ";")
rows = []
ids = rng.sample(range(1, 10 * m), m)
for tid in ids:
    who = rng.randint(1, max(1, n - n // 8))
    day = rng.randint(1, 24)
    done = "NULL" if rng.random() < 0.3 and who % 5 else f"'2026-12-{day:02d}'"
    rows.append(f"({tid}, {who}, '{rng.choice(tests)}', '2026-12-{day:02d}', {done})")
for i in range(0, len(rows), 250):
    print("INSERT INTO lab_tests VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
