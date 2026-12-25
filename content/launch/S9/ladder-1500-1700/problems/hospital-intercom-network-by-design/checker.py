def fail(why):
    print(why)
    sys.exit(1)


def main():
    import sys as s
    n, d, l = map(int, open(s.argv[1]).read().split())
    want = open(s.argv[2]).read().split()
    got = open(s.argv[3]).read().split()
    if want == ["-1"]:
        if got != ["-1"]:
            fail("no network exists, expected -1")
        return
    if got == ["-1"]:
        fail("a network exists but -1 was printed")
    if len(got) != 2 * (n - 1):
        fail("wrong number of values")
    try:
        xs = [int(x) for x in got]
    except ValueError:
        fail("not a number")
    g = [[] for _ in range(n + 1)]
    for u, v in zip(xs[::2], xs[1::2]):
        if not (1 <= u <= n and 1 <= v <= n) or u == v:
            fail("bad cable")
        g[u].append(v)
        g[v].append(u)

    def walk(start):
        dist = [-1] * (n + 1)
        dist[start] = 0
        queue = [start]
        for u in queue:
            for v in g[u]:
                if dist[v] < 0:
                    dist[v] = dist[u] + 1
                    queue.append(v)
        return queue, dist

    queue, dist = walk(1)
    if len(queue) != n:
        fail("not all rooms are joined")
    queue, dist = walk(queue[-1])
    if dist[queue[-1]] != d:
        fail("longest call is not d")
    if sum(1 for u in range(1, n + 1) if len(g[u]) == 1) != l:
        fail("number of end rooms is not l")


import sys
main()
