import sys


def watch_minutes(visits):
    # visits is a list of (l, r). Return the minutes with exactly one courier inside.
    s = sorted(visits)
    total = sum(r - l for l, r in s)
    for (a, b), (c, d) in zip(s, s[1:]):
        total -= 2 * max(0, min(b, d) - c)
    return max(0, total)


def main():
    data = list(map(int, sys.stdin.read().split()))
    visits = [(data[i], data[i + 1]) for i in range(1, len(data), 2)]
    print(watch_minutes(visits))


main()
