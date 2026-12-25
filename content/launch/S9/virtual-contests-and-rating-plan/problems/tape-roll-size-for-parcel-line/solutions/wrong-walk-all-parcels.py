import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, fee, holder = data[0], data[1], data[2]
    a = data[3:]
    best = None
    for length in range(max(a), sum(a) + 1):
        rolls, left = 1, length
        for need in a:
            if need > left:
                rolls += 1
                left = length
            left -= need
        total = rolls * (length + fee) + holder * length
        if best is None or total < best[0]:
            best = (total, length)
    print(*best)


main()
