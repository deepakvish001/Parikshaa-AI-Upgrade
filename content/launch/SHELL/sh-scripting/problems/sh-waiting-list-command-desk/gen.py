import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["Ravi", "Meena", "Asha Rani", "Ravi Kumar", "Kumar", "Asha", "Imran", "Sunil Das", "Das", "Rani", "Joseph", "Lata Devi Sen"]
trains = ["12952", "22436", "12004", "19019", "54321", "11078"]
if kind == "one":
    trains = trains[:1]
    names = names[:4]
if kind == "churn":
    names = names[:3]
    trains = trains[:2]
if kind == "big":
    names = [a + " " + b for a in ["Ram", "Sita", "Gita", "Hari", "Om", "Uma", "Jai", "Dev"] for b in ["Lal", "Nath", "Bai", "Rao", "Sen", "Das"]]
print(q)
for _ in range(q):
    r = rng.randint(1, 10)
    train = rng.choice(trains)
    if r <= 5:
        command = "book"
    elif r <= 8:
        command = "cancel"
    else:
        command = "show"
    if kind == "nobook" and command == "book":
        command = "show"
    if command == "show":
        print(command + "," + train)
    else:
        n = 8 if kind == "big" else rng.randint(1, 3)
        print(",".join([command, train] + [rng.choice(names) for _ in range(n)]))
