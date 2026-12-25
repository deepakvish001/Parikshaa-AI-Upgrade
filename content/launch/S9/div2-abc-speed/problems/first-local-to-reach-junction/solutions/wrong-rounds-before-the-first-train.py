import sys


def first_arrival(t, trains):
    # trains[i] = (f, p, r) of service i + 1. Return (arrival minute, service number).
    best, number = None, 0
    for i, (f, p, r) in enumerate(trains, 1):
        leave = f
        if t != f:
            leave = f + (t - f + p - 1) // p * p
        arrive = leave + r  # viz: train
        if best is None or arrive < best:
            best, number = arrive, i
    return best, number


def main():
    data = list(map(int, sys.stdin.read().split()))
    trains = [tuple(data[j: j + 3]) for j in range(2, len(data), 3)]
    print(*first_arrival(data[1], trains))


main()
