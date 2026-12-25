import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows = [(data[i], data[i + 1]) for i in range(1, 2 * data[0] + 1, 2)]
    events = sorted([(a, 1, i) for i, (a, b) in enumerate(rows)] + [(b, -1, i) for i, (a, b) in enumerate(rows)])
    need = []
    for skip in range(len(rows)):
        running = peak = 0
        for hour, step, i in events:
            if i != skip:
                running += step
                if running > peak:
                    peak = running
        need.append(peak)
    best = min(need)
    print(best, need.count(best))


main()
