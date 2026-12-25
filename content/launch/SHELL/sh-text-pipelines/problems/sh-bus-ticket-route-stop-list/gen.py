import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
stops = ["depot", "market", "school", "temple", "lake", "mill", "gate", "park", "a", "ab"]
routes = [7, 42, 100, 9, 10, 1, 999]
if kind == "one":
    routes, stops = [5], ["depot"]
elif kind == "stops":
    routes = [12]
elif kind == "routes":
    stops = ["market"]
elif kind == "many":
    routes = list(range(1, 1000))
print(n)
for i in range(n):
    print(f"T{i + 1},{rng.choice(routes)},{rng.choice(stops)}")
