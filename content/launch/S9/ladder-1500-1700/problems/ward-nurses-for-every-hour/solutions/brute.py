import sys


def main():
    data = sys.stdin.read().split()
    m, n = int(data[0]), int(data[1])
    need = [int(x) for x in data[2:2 + m]]
    rest = [int(x) for x in data[2 + m:]]
    blocks = [(rest[2 * i], rest[2 * i + 1]) for i in range(n)]
    best = -1
    for mask in range(1 << n):
        have = [0] * m
        size = 0
        for i, (l, r) in enumerate(blocks):
            if mask >> i & 1:
                size += 1
                for h in range(l - 1, r):
                    have[h] += 1
        if all(have[h] >= need[h] for h in range(m)) and (best < 0 or size < best):
            best = size
    print(best)


main()
