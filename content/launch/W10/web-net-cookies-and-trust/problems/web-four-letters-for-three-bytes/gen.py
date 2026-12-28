import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import base64
n, size, kind = A[1], A[2], A[3]
PLAIN = "ABCMRTZabcdeghimnorstuyz0123456789 .,:-!()\"="
HIGH = "???>>>~~~{}|"
FAR = "éñüçöß₹€£°½मसालढबचयगரபतதমழਢਬবল茶😀🍛🎉🚌"


def text(size):
    if kind == "short":
        size = rng.randint(0, 4)
    out = []
    for _ in range(size):
        r = rng.random()
        if kind == "plain":
            out.append(rng.choice(PLAIN))
        elif kind == "high":
            out.append(rng.choice(HIGH if r < 0.7 else PLAIN))
        elif kind == "far":
            out.append(rng.choice(FAR if r < 0.7 else PLAIN))
        else:
            out.append(rng.choice(PLAIN if r < 0.6 else HIGH if r < 0.8 else FAR))
    return "".join(out).replace("  ", " a").replace("  ", " a")


rows = [str(n)]
for i in range(n):
    t = text(size if n == 1 or n >= 1000 else rng.randint(0, size))
    if (rng.random() < 0.5) if n > 1 else A[0] % 2:
        rows.append('E "%s"' % t)
    else:
        rows.append('D "%s"' % base64.b64encode(t.encode("utf-8")).decode())
print("\n".join(rows))
