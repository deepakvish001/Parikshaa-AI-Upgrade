import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, need, a = data[0], data[1], data[2:]
    best, ways = 0, 0
    for mask in range(2 ** (n - 1)):
        spell, count, good = 0, 0, True
        for i in range(n):
            spell ^= a[i]
            if i == n - 1 or (mask >> i) % 2 == 1:
                if spell < need:
                    good = False
                count += 1
                spell = 0
        if good:
            if count > best:
                best, ways = count, 1
            elif count == best:
                ways += 1
    print(best, ways % 1000000007)


main()
