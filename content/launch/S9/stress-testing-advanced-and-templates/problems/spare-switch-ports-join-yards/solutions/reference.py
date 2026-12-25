import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def fewest_groups(n, q, tracks):
    # q[i] is the spare ports of junction i + 1, tracks is a list of (u, v). Return the fewest groups.
    parent = list(range(n + 1))
    for u, v in tracks:
        a, b = find(parent, u), find(parent, v)
        if a != b:
            parent[a] = b
    ports = [0] * (n + 1)
    for i in range(1, n + 1):
        ports[find(parent, i)] += q[i - 1]
    groups = 0
    useful = 0
    total = 0
    for i in range(1, n + 1):
        if find(parent, i) == i:
            groups += 1
            if ports[i] > 0:  # viz: group
                useful += 1
                total += ports[i]
    merges = max(0, min(useful - 1, total // 2))
    return groups - merges


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    q = data[2: 2 + n]
    rest = data[2 + n: 2 + n + 2 * m]
    print(fewest_groups(n, q, list(zip(rest[0::2], rest[1::2]))))


main()
