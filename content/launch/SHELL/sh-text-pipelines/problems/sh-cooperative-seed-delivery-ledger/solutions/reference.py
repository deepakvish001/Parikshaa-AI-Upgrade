import sys

data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
names = {}
for i in range(n):
    names[int(data[2 + 2 * i])] = data[3 + 2 * i]
total = {}
base = 2 + 2 * n
for i in range(m):
    who = int(data[base + 2 * i])
    total[who] = total.get(who, 0) + int(data[base + 2 * i + 1])
for who in sorted((w for w in names if w in total), key=lambda w: (-total[w], w)):
    print("GOT", who, names[who], total[who])
for who in sorted(w for w in names if w not in total):
    print("NONE", who, names[who])
for who in sorted(w for w in total if w not in names):
    print("GUEST", who, total[who])
