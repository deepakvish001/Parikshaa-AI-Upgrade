import sys


def shortest_run(n, need, a):
    # Return (start, length) of the best run, or (-1, -1).
    kinds = [b for b in range(20) if need >> b & 1]
    count = [0] * 20
    start, length, left = -1, n + 1, 0
    for right in range(n):
        for b in kinds:
            count[b] += a[right] >> b & 1
        while sum(count) >= 2 * len(kinds) and all(count[b] for b in kinds):
            if right - left + 1 < length:
                start, length = left + 1, right - left + 1
            for b in kinds:
                count[b] -= a[left] >> b & 1
            left += 1
    if start < 0:
        return -1, -1
    return start, length


def main():
    data = sys.stdin.read().split()
    n, need = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(*shortest_run(n, need, a))


main()
