import sys


def no(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
out = open(sys.argv[3]).read().split()
if len(out) != n:
    no("expected %d gang numbers, got %d" % (n, len(out)))
try:
    gang = [int(x) for x in out]
except ValueError:
    no("a gang number is not an integer")
if any(g < 1 or g > k for g in gang):
    no("a gang number is outside 1..k")
deg = [0] * n
same = [0] * n
for i in range(m):
    u, v = int(data[3 + 2 * i]) - 1, int(data[4 + 2 * i]) - 1
    deg[u] += 1
    deg[v] += 1
    if gang[u] == gang[v]:
        same[u] += 1
        same[v] += 1
for v in range(n):
    if same[v] > deg[v] // k:
        no("coolie %d has %d friends inside, at most %d allowed" % (v + 1, same[v], deg[v] // k))
