import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
b = A[3]
a = A[4]
print(b, a)
words = ["door", "bell", "paper", "fan", "light", "seat 12", "water", "ALERT", "raised ALERT", "quiet"]
rate = {"mix": 0.2, "none": 0.0, "dense": 0.6, "rare": 0.02, "all": 1.0, "sparse": 0.1}[kind]
for i in range(n):
    level = "ALERT" if rng.random() < rate else rng.choice(["INFO", "INFO", "WARN", "ALERTS", "NOALERT"])
    text = "%02d:%02d %s" % (9 + i // 600 % 12, i % 60, level)
    if rng.random() < 0.9:
        text += " " + rng.choice(words)
    print(text)
