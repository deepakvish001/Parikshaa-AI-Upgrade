import sys


def stop(why):
    print(why)
    sys.exit(1)


n, D, L = map(int, open(sys.argv[1]).read().split())
want = open(sys.argv[2]).read().split()
try:
    got = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    stop("not an integer")
if want == ["-1"]:
    if got != [-1]:
        stop("no plan exists, expected -1")
    sys.exit(0)
if len(got) != 2 * (n - 1):
    stop("expected n - 1 tracks")
if any(v < 1 or v > n for v in got):
    stop("a station is out of range")
near = [[] for _ in range(n + 1)]
for i in range(0, len(got), 2):
    near[got[i]].append(got[i + 1])
    near[got[i + 1]].append(got[i])


def walk(start):
    dist = [-1] * (n + 1)
    dist[start] = 0
    order = [start]
    for u in order:
        for v in near[u]:
            if dist[v] < 0:
                dist[v] = dist[u] + 1
                order.append(v)
    return order, dist


order, dist = walk(1)
if len(order) != n:
    stop("the stations are not all connected")
order, dist = walk(order[-1])
if dist[order[-1]] != D:
    stop("the longest ride is not D")
if sum(1 for v in range(1, n + 1) if len(near[v]) == 1) != L:
    stop("the number of dead ends is not L")
sys.exit(0)
