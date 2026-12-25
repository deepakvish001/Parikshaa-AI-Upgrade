import sys


def fewest_booths(n, d, built, edges):
    # d[i] belongs to station i + 1; built lists stations with a booth. Return the fewest new booths.
    far = 10**9
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in near[x]:
            if y != parent[x]:
                parent[y] = x
                order.append(y)
    need = [0] + list(d)
    have = [far] * (n + 1)
    for b in built:
        have[b] = 0
    booths = 0
    for v in reversed(order):
        if have[v] == 0:
            need[v] = far
        elif need[v] == 0:  # viz: build
            booths += 1
            have[v] = 0
            need[v] = far
        p = parent[v]
        if p:
            if have[v] + 1 > need[v] - 1:
                need[p] = min(need[p], need[v] - 1)
            have[p] = min(have[p], have[v] + 1)
    if need[1] <= n:
        booths += 1
    return booths


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, e = data[0], data[1]
    d = data[2: 2 + n]
    built = data[2 + n: 2 + n + e]
    rest = data[2 + n + e:]
    print(fewest_booths(n, d, built, list(zip(rest[0::2], rest[1::2]))))


main()
