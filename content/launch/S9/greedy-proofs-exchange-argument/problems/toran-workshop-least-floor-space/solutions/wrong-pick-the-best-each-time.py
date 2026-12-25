import sys


def least_floor(parent, s):
    # parent[i] is the parent of part i, for i = 2..n; s[i] is its area.
    n = len(s) - 1
    kids = [[] for _ in range(n + 1)]
    peak = [0] * (n + 1)
    for v in range(n, 0, -1):
        rest = kids[v][:]
        held = 0
        high = 0
        while rest:
            j = 0
            for k in range(len(rest)):
                if peak[rest[k]] - s[rest[k]] > peak[rest[j]] - s[rest[j]]:
                    j = k
            c = rest.pop(j)
            high = max(high, held + peak[c])
            held += s[c]
        peak[v] = max(high, held + s[v])  # viz: part
        if v > 1:
            kids[parent[v]].append(v)
    return peak[1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(least_floor([0, 0] + data[n + 1:], [0] + data[1:n + 1]))


main()
