import sys


def longest_ladder(n, a):
    # Return the largest number of diyas in a ladder.
    top = max(a)
    spf = [0] * (top + 1)
    for p in range(int(top ** 0.5), 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, top + 1, p))
    plain = [0] * (top + 1)
    skip = [0] * (top + 1)
    best = 0
    for x in sorted(a):
        primes, rest = [], x
        while rest > 1:
            p = spf[rest] or rest
            primes.append(p)
            while rest % p == 0:
                rest //= p
        one, two = 1, 1
        for i, p in enumerate(primes):
            y = x // p
            if plain[y] >= one:
                one = plain[y] + 1
            if skip[y] >= two:
                two = skip[y] + 1
            for q in primes[i + 1:]:
                if y % q == 0 and plain[y // q] >= two:
                    two = plain[y // q] + 1
        plain[x] = one
        skip[x] = max(one, two)  # viz: place
        best = max(best, skip[x])
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:n + 1]]
    print(longest_ladder(n, a))


main()
