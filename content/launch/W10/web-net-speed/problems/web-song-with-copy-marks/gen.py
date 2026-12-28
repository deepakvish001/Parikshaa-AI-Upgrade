import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
print(t)
room = 200000 // t
for _ in range(t):
    size, spent, out = 0, 0, []
    letters = rng.choice(["ab", "a", "larido_", "abcdefghijklmnopqrstuvwxyz_"])
    count = n if n > 100 else rng.randint(1, n)
    bad = rng.randint(1, count) if kind == "broken" or (kind == "mix" and rng.random() < 0.2) else -1
    for i in range(count):
        left = room - spent
        if left <= 0:
            break
        if size == 0 or rng.random() < (0.9 if kind == "plain" else 0.4):
            if size == 0 and kind == "broken" and rng.random() < 0.1:
                out.append("(%d,%d)" % (rng.randint(1, 3), 1))
                break
            word = "".join(rng.choice(letters) for _ in range(min(left, rng.randint(1, 5))))
            out.append(word)
            size += len(word)
            spent += len(word)
            continue
        cap = min(left, max(12, 3 * room // max(1, count)) if n > 100 else 12)
        back = rng.randint(1, size)
        if kind == "short":
            back = min(size, rng.randint(1, 3))
        if kind == "front" or rng.random() < 0.15:
            back = size
        length = rng.randint(1, cap)
        if kind == "short":
            length = min(cap, back + rng.randint(1, max(1, cap)))
        if kind == "exact":
            length = min(cap, max(1, back + rng.choice([-1, 0, 0, 1])))
        if i == bad:
            back = size + rng.choice([1, 1, 2, 50])
        out.append("(%d,%d)" % (back, length))
        size += length
        spent += length
    print("".join(out))
