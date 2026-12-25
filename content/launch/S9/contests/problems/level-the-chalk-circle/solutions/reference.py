import sys


def fewest_added(n, a):
    total = sum(a)
    if total % n:
        return n - total % n
    goal = total // n
    weighted = 0
    for i, x in enumerate(a, 1):
        weighted = (weighted + i * (x - goal)) % n  # viz: add
    return 0 if weighted == 0 else n


def main():
    data = sys.stdin.read().split()
    print(fewest_added(int(data[0]), [int(x) for x in data[1:]]))


main()
