import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    factors = []
    for x in a:
        found, d = [], 2
        while d * d <= x:
            while x % d == 0:
                found.append(d)
                x //= d
            d += 1
        if x > 1:
            found.append(x)
        factors.append(found)
    total = 0
    for l in range(n):
        power = {}
        divisors = 1
        for r in range(l, n):
            for p in factors[r]:
                e = power.get(p, 0)
                divisors = divisors // (e + 1) * (e + 2)
                power[p] = e + 1
            if divisors >= k:
                total += n - r
                break
    print(total)


main()
