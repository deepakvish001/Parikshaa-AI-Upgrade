import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
names = ["Asha", "Ravi", "Meena", "Kabir", "Sonu", "Tara"]
for _ in range(n):
    real = [rng.choice(names) + " present", "Roll #" + str(rng.randint(1, 60)) + " absent", rng.choice(names) + " late # bus", "  " + rng.choice(names) + " leave", "\t" + str(rng.randint(1, 99))]
    junk = ["", "# holiday", "   # call parents", "\t# fee", "    ", "\t", "#", "## week two", " \t "]
    pool = real if kind == "real" else junk if kind == "junk" else real + junk
    print(rng.choice(pool))
