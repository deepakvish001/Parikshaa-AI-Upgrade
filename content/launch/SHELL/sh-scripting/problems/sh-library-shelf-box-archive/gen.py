import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
shelves = ["s1", "s2", "a"]
names = ["n", "m", "1", "10", "2", "ab"]
boxes = ["x", "y", "z"]
if kind == "one":
    shelves, names, boxes = ["s1"], ["n", "m"], ["x"]
if kind == "many":
    shelves = ["s1", "s2", "a", "b7", "shelfabc"]
    names = ["u%d" % i for i in range(20)]
weights = {"pack": [35, 25, 20, 10, 10], "open": [25, 15, 35, 10, 15], "put": [70, 10, 5, 5, 10], "look": [25, 15, 10, 25, 25]}.get(kind, [40, 18, 18, 10, 14])
print(q)
for i in range(q):
    cmd = rng.choices(["put", "pack", "open", "list", "show"], weights)[0]
    if i == 0 and kind != "bare":
        cmd = "put"
    if kind == "bare":
        cmd = rng.choice(["pack", "open", "list", "show"])
    if cmd == "put":
        text = " ".join("".join(rng.choice("abcde") for _ in range(rng.randint(1, 5))) for _ in range(rng.randint(1, 4)))
        print("put", rng.choice(shelves), rng.choice(names), text)
    elif cmd == "pack":
        print("pack", rng.choice(shelves), rng.choice(boxes))
    elif cmd == "show":
        print("show", rng.choice(shelves))
    else:
        print(cmd, rng.choice(boxes))
