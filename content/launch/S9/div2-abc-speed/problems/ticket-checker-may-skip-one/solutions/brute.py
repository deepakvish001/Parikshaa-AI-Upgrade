import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, s = data[0], data[1]
    coach = data[2:]
    best = None
    for skip in range(m):
        rest = sorted(coach[:skip] + coach[skip + 1:])
        if not rest:
            best = 0
            break
        low, high = rest[0], rest[-1]
        down_first = abs(s - low) + (high - low)
        up_first = abs(s - high) + (high - low)
        value = min(down_first, up_first)
        if best is None or value < best:
            best = value
    print(best)


main()
