import sys


def total_time(n, m, shown):
    total = 0
    before = 0
    for now in shown:
        lap = (now - before) % 60
        total += lap
        before = now
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(total_time(data[0], data[1], data[2:]))


main()
