import sys


def make_gangs(n, k, edges):
    # edges holds pairs (u, v) with coolies counted from 1. Return a list of n gangs from 1 to k.
    friends = [[] for _ in range(n)]
    for u, v in edges:
        friends[u - 1].append(v - 1)
        friends[v - 1].append(u - 1)
    gang = [0] * n
    same = [len(f) for f in friends]
    todo = list(range(n))
    while todo:
        v = todo.pop()
        d = len(friends[v])
        if same[v] <= d // k:  # viz: check
            continue
        count = [0] * min(k, d + 1)
        for u in friends[v]:
            if gang[u] < len(count):
                count[gang[u]] += 1
        old = gang[v]
        new = count.index(min(count))
        gang[v] = new
        same[v] = count[new]
        for u in friends[v]:
            if gang[u] == old:
                same[u] -= 1
            elif gang[u] == new:
                same[u] += 1
                if same[u] > len(friends[u]) // k:
                    todo.append(u)
    return [g + 1 for g in gang]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, k = data[:3]
    edges = list(zip(data[3::2], data[4::2]))
    print(*make_gangs(n, k, edges))


main()
