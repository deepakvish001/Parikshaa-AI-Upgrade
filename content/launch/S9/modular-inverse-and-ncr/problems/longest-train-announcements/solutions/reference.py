import sys


def announced_coaches(n, a):
    # Return the expected sum of the announced lengths, mod 1000000007.
    mod = 1000000007
    inverse = [0, 1] + [0] * (n - 1)
    for i in range(2, n + 1):
        inverse[i] = (mod - mod // i) * inverse[mod % i] % mod
    lengths = sorted(a)
    total = 0
    share = 0
    for i in range(n):
        if i == 0 or lengths[i] != lengths[i - 1]:
            share = inverse[n - i]
        total = (total + lengths[i] * share) % mod  # viz: add
    return total


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print(announced_coaches(data[0], data[1:]))


main()
