import sys


def line_touches(n, L, moves):
    at = 0
    beeps = 0
    for move in moves:
        to = at + move
        if move > 0:
            beeps += to // L - at // L  # viz: ahead
        else:
            beeps += at // L - to // L
        at = to
    return beeps


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(line_touches(data[0], data[1], data[2:]))


main()
