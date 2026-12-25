import sys


def announced_coaches(n, a):
    # Return the expected sum of the announced lengths, mod 1000000007.
    mod = 1000000007
    inverse = [0, 1] + [0] * (n - 1)
    for i in range(2, n + 1):
        inverse[i] = (mod - mod // i) * inverse[mod % i] % mod
    total = 0
    for x in a:
        at_least = 0
        for y in a:
            if y >= x:
                at_least += 1
        total = (total + x * inverse[at_least]) % mod
    return total


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print(announced_coaches(data[0], data[1:]))


main()
