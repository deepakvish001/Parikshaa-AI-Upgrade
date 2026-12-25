import sys


def count_packings(n, L, c):
    # Cut c into blocks of at least L distinct numbers. Return the count mod 1000000007.
    MOD = 1000000007
    ways = [0] * (n + 1)
    prefix = [0] * (n + 2)
    ways[0] = 1
    for i in range(1, n + 1):
        inside = set()
        for j in range(i - 1, -1, -1):
            if c[j] in inside:
                break
            inside.add(c[j])
            if i - j >= L:
                ways[i] = (ways[i] + ways[j]) % MOD
    return ways[n]
    seen = {}
    low = 0
    for i in range(1, n + 1):
        x = c[i - 1]
        low = max(low, seen.get(x, 0))
        seen[x] = i
        high = i - L
        if high >= low:
            ways[i] = (prefix[high + 1] - prefix[low]) % MOD
        prefix[i + 1] = (prefix[i] + ways[i]) % MOD  # viz: strip
    return ways[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    print(count_packings(n, L, data[2:2 + n]))


main()
