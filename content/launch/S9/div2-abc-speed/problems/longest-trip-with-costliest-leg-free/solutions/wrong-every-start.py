import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, b, fare = data[0], data[1], data[2:]
    best = 0
    for start in range(n):
        total = top = 0
        for end in range(start, n):
            total += fare[end]
            top = max(top, fare[end])
            if total - top <= b:
                best = max(best, end - start + 1)
    print(best)


main()
