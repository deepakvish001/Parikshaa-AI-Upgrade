import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    b = [0] + [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:2 + n + 2 * m]]
    edges = list(zip(rest[0::2], rest[1::2]))
    label = list(range(n + 1))
    side = [1] * (n + 1)
    changed = True
    while changed:
        changed = False
        for x, y in edges:
            if label[x] != label[y]:
                changed = True
                if label[x] < label[y]:
                    label[y], side[y] = label[x], -side[x]
                else:
                    label[x], side[x] = label[y], -side[y]
    odd = set(label[x] for x, y in edges if side[x] == side[y])
    total = {}
    for i in range(1, n + 1):
        total[label[i]] = total.get(label[i], 0) + side[i] * b[i]
    print(sum((s % 2 != 0) if g in odd else (s != 0) for g, s in total.items()))


main()
