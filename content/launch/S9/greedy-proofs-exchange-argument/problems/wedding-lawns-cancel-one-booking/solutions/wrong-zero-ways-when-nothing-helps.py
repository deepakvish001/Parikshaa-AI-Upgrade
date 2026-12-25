import sys


def cancel_one(s, e):
    events = sorted([(x, 1) for x in s] + [(x, -1) for x in e])
    running = peak = first = last = 0
    for k in range(len(events)):
        hour, step = events[k]
        running += step  # viz: event
        if running > peak:
            peak, first, last = running, hour, events[k + 1][0]
        elif running == peak and step == 1:
            last = events[k + 1][0]
    covering = sum(1 for a, b in zip(s, e) if a <= first and b >= last)
    if covering:
        return peak - 1, covering
    return peak, covering


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*cancel_one(data[1::2], data[2::2]))


main()
