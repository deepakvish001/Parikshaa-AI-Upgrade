import sys


def main():
    data = sys.stdin.read().split()
    n, x, q = int(data[0]), int(data[1]), int(data[2])
    commands = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(q)]
    total = 0
    for first in range(q):
        place = x
        for last in range(first, q):
            kind, k = commands[last]
            if kind == 1:
                place = (place + k) % n
            else:
                place = (k - place) % n
            if place == x:
                total += 1
    print(total)


main()
