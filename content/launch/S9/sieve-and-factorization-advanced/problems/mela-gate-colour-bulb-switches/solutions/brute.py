import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    colour = data[2:]
    best = None
    for times in itertools.product(range(c), repeat=n):
        ok = True
        for bulb in range(1, n + 1):
            total = colour[bulb - 1]
            for button in range(1, n + 1):
                if bulb % button == 0:
                    total += times[button - 1]
            if total % c:
                ok = False
                break
        if ok and (best is None or sum(times) < best):
            best = sum(times)
    print(best)


main()
