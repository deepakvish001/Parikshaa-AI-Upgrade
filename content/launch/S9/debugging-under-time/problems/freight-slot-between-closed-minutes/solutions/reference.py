import sys


def freight_starts(n, t, d, blocks):
    # blocks is a list of (s, e). Return (number of starts, earliest start or -1).
    blocks = sorted(blocks) + [(t + 1, t + 1)]
    free, total, first = 1, 0, -1
    for i, (s, e) in enumerate(blocks):
        gap = s - free
        if gap >= d:  # viz: look
            total += gap - d + 1
            if first == -1:
                first = free
        free = max(free, e + 1)
    return total, first


def main():
    data = sys.stdin.read().split()
    n, t, d = int(data[0]), int(data[1]), int(data[2])
    blocks = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
    print(*freight_starts(n, t, d, blocks))


main()
