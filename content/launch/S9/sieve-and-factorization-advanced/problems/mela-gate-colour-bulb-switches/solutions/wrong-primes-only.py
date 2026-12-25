import sys


def min_presses(n, c, colour):
    # colour[i] is the colour of bulb i, for i = 1..n. Return the fewest presses.
    added = [0] * (n + 1)
    total = 0
    for i in range(1, n + 1):
        need = -(colour[i] + added[i]) % c  # viz: press
        total += need
        if need and (i == 1 or all(i % d for d in range(2, int(i ** 0.5) + 1))):
            for j in range(i + i, n + 1, i):
                added[j] += need
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    print(min_presses(n, c, [0] + data[2:]))


main()
