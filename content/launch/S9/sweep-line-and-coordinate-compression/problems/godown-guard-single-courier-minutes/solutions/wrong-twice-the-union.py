import sys


def watch_minutes(visits):
    # visits is a list of (l, r). Return the minutes with exactly one courier inside.
    events = []
    for l, r in visits:
        events.append((l, 1))
        events.append((r, -1))
    events.sort()
    union = inside = last = 0
    for minute, change in events:
        if inside > 0:
            union += minute - last
        inside += change
        last = minute
    return max(0, 2 * union - sum(r - l for l, r in visits))


def main():
    data = list(map(int, sys.stdin.read().split()))
    visits = [(data[i], data[i + 1]) for i in range(1, len(data), 2)]
    print(watch_minutes(visits))


main()
