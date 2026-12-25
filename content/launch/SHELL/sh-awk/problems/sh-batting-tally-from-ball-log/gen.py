import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
pool = ["Aman", "Bina Rao", "Charu", "Dev Das", "Esha", "Farid", "Gita", "Hari Om", "Ira", "Jai", "Kabir", "Leela", "Mohan", "Nia"]
bowlers = ["Zed", "Yash Pal", "Vik"]
if kind == "big":
    names = ["P" + chr(97 + i // 26) + chr(97 + i % 26) for i in range(60)]
    n = 5000
else:
    names = rng.sample(pool, rng.randint(1, 5))
    n = rng.randint(1, 20)
faced = {}
out = set()
done = 0
while done < n:
    alive = [x for x in names if x not in out and faced.get(x, 0) < 150]
    if not alive:
        break
    b = rng.choice(alive)
    if kind == "zeros":
        r = rng.choice(["0", "0", "0", "1", "W"])
    elif kind == "tie":
        r = rng.choice(["1", "2"]) if b not in faced else "0"
    else:
        r = rng.choice(["0", "1", "1", "2", "3", "4", "4", "6"] + (["W"] if rng.random() < 0.5 else []))
    if kind == "big" and r == "W" and rng.random() < 0.9:
        r = "1"
    faced[b] = faced.get(b, 0) + 1
    if r == "W":
        out.add(b)
    print(f"{b},{rng.choice(bowlers)},{r}")
    done += 1
