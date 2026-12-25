import sys


def best_truck(n, v, pairs):
    bad = [0] * n
    for p, q in pairs:
        p, q = p - 1, q - 1
        bad[p] |= 1 << q
        if (p < n // 2) == (q < n // 2):
            bad[q] |= 1 << p
    half = n // 2
    rest = n - half
    best = [0]
    ways = [1]
    for i in range(rest):
        value = v[half + i]
        clash = bad[half + i] >> half
        for mask in range(1 << i):
            keep = mask & ~clash
            top, number = best[mask], ways[mask]
            take = best[keep] + value
            if take > top:
                top, number = take, ways[keep]
            elif take == top:
                number += ways[keep]
            best.append(top)
            ways.append(number)
        now = best[-1]  # viz: table
    chosen = [(0, 0, (1 << rest) - 1)]
    for i in range(half):
        chosen += [(used | 1 << i, total + v[i], free & ~(bad[i] >> half)) for used, total, free in chosen if not bad[i] & used]
    answer, count = 0, 0
    for used, total, free in chosen:
        whole = total + best[free]
        if whole > answer:
            answer, count = whole, ways[free]
        elif whole == answer:
            count += ways[free]
        seen = answer  # viz: join
    return answer, count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    pairs = [(data[2 + n + 2 * k], data[3 + n + 2 * k]) for k in range(m)]
    print(*best_truck(n, data[2:2 + n], pairs))


main()
