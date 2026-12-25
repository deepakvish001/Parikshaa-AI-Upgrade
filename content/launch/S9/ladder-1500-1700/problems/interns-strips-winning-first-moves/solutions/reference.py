import sys


def winning_moves(a, k):
    total = 0
    for x in a:
        total ^= x % (k + 1)
    if total == 0:
        return 0
    ways = 0
    for x in a:
        now = x % (k + 1)
        want = now ^ total
        if want < now or (want <= k and x > k):
            ways += 1  # viz: good
    return ways


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(winning_moves(a, k))


main()
