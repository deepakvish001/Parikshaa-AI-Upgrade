import sys


def main():
    data = sys.stdin.read().split()
    n, W, R = int(data[0]), int(data[1]), int(data[2])
    rows = [tuple(int(x) for x in data[3 + 3 * i:6 + 3 * i]) for i in range(n)]

    def groups(part):
        out = [(0, 0, 0)]
        for w, r, s in part:
            out += [(a + w, b + r, c + s) for a, b, c in out]
        return out

    left = sorted((g for g in groups(rows[:n // 2]) if g[0] <= W and g[1] <= R), reverse=True)
    right = sorted(groups(rows[n // 2:]))
    added, strong, need, best = 0, 0, 0, 0
    for w, r, s in left:
        while added < len(right) and right[added][0] <= W - w:
            if right[added][2] > strong:
                strong, need = right[added][2], right[added][1]
            added += 1
        best = max(best, s + strong if need <= R - r else s)
    print(best)


main()
