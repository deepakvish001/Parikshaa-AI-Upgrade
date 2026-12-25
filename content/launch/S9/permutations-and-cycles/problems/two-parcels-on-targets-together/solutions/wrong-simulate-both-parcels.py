import sys


def solve_pair(d1, len1, d2, len2):
    g, rest, x0, x1 = len1, len2, 1, 0
    while rest:
        k = g // rest
        g, rest = rest, g - k * rest
        x0, x1 = x1, x0 - k * x1
    if (d2 - d1) % g:
        return -1
    step = len2 // g
    k = (d2 - d1) // g * x0 % step
    return d1 + len1 * k


def meeting_nights(n, p, asks):
    # p[u] is where the parcel on shelf u goes; asks holds (a, x, b, y). Return a list of nights.
    cycle = [0] * (n + 1)
    place = [0] * (n + 1)
    size = [0]
    for start in range(1, n + 1):
        if cycle[start]:
            continue
        number = len(size)
        length = 0
        at = start
        while not cycle[at]:
            cycle[at] = number
            place[at] = length  # viz: walk
            length += 1
            at = p[at]
        size.append(length)
    answers = []
    for a, x, b, y in asks:
        if cycle[a] != cycle[x] or cycle[b] != cycle[y]:
            answers.append(-1)
            continue
        limit = size[cycle[a]] * size[cycle[b]]
        t = 0
        while t < limit and (a != x or b != y):
            a, b, t = p[a], p[b], t + 1
        answers.append(t if a == x and b == y else -1)
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    p = [0] + d[2:n + 2]
    asks = [d[n + 2 + 4 * j:n + 6 + 4 * j] for j in range(q)]
    print(*meeting_nights(n, p, asks), sep="\n")


main()
