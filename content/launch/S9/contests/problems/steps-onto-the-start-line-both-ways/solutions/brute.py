import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    L = data[1]
    at, beeps = 0, 0
    for move in data[2:]:
        step = 1 if move > 0 else -1
        laps, rest = divmod(abs(move), L)
        beeps += laps
        at += step * laps * L
        for _ in range(rest):
            at += step
            if at % L == 0:
                beeps += 1
    print(beeps)


main()
