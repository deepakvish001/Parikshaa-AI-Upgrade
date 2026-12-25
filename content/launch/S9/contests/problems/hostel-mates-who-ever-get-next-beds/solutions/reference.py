import sys


def neighbour_pairs(n, p):
    cycle = [-1] * n
    step = [0] * n
    size = []
    for first in range(n):
        if cycle[first] >= 0:
            continue
        at, count = first, 0
        while cycle[at] < 0:
            cycle[at] = len(size)
            step[at] = count
            count += 1
            at = p[at] - 1
        size.append(count)
    classes = set()
    total = 0
    for x in range(n - 1):
        u, v = x, x + 1
        if cycle[u] > cycle[v]:
            u, v = v, u
        a, b = cycle[u], cycle[v]
        if a == b:
            length = size[a]
            d = (step[v] - step[u]) % length
            d = min(d, length - d)
            pairs = length // 2 if 2 * d == length else length
        else:
            g, h = size[a], size[b]
            while h:
                g, h = h, g % h
            d = (step[v] - step[u]) % g
            pairs = size[a] // g * size[b]
        key = (a, b, d)
        if key not in classes:
            classes.add(key)
            total += pairs  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(neighbour_pairs(data[0], data[1:]))


main()
