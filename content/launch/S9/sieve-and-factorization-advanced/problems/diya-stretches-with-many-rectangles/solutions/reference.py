import sys


def count_grand(n, k, a):
    # Return the number of stretches whose product has at least k divisors.
    top = max(a)
    spf = [0] * (top + 1)
    for p in range(int(top ** 0.5), 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, top + 1, p))
    cache = {}
    parts = []
    for x in a:
        if x not in cache:
            found, rest = [], x
            while rest > 1:
                p = spf[rest] or rest
                e = 0
                while rest % p == 0:
                    rest //= p
                    e += 1
                found.append((p, e))
            cache[x] = found
        parts.append(cache[x])
    power = [0] * (top + 1)
    divisors = 1
    left = 0
    total = 0
    for right in range(n):
        for p, e in parts[right]:
            old = power[p]
            divisors = divisors // (old + 1) * (old + e + 1)
            power[p] = old + e
        while left <= right and divisors >= k:
            for p, e in parts[left]:
                old = power[p]
                divisors = divisors // (old + 1) * (old - e + 1)
                power[p] = old - e
            left += 1
        total += left  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:n + 2]]
    print(count_grand(n, k, a))


main()
