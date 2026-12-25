import sys


def ring_ways(n, a, q, l, r):
    # Return, for each order, the number of divisors of lcm(a[l..r]) modulo 1000000007.
    mod = 1000000007
    top = 100000
    spf = [0] * (top + 1)
    for p in range(int(top ** 0.5), 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, top + 1, p))
    drop = [0] + [k * pow(k + 1, mod - 2, mod) % mod for k in range(1, 20)]
    tree = [1] * (n + 1)

    def multiply(position, factor):
        i = n + 1 - position
        while i <= n:
            tree[i] = tree[i] * factor % mod
            i += i & -i

    def suffix(position):
        i = n + 1 - position
        result = 1
        while i:
            result = result * tree[i] % mod
            i &= i - 1
        return result

    waiting = [[] for _ in range(n + 1)]
    for index in range(q):
        waiting[r[index]].append(index)
    latest = {}
    answers = [1] * q
    for position in range(1, n + 1):
        rest = a[position - 1]
        gain = 1
        removed = {}
        while rest > 1:
            p = spf[rest] or rest
            if p > 320:
                break
            e = 0
            while rest % p == 0:
                rest //= p
                e += 1
                seen = latest.get((p, e))
                if seen:
                    removed[seen] = removed.get(seen, 1) * drop[e] % mod
                latest[(p, e)] = position
            gain = gain * (e + 1)
        multiply(position, gain % mod)  # viz: add
        for seen, factor in removed.items():
            multiply(seen, factor)  # viz: move
        for index in waiting[position]:
            answers[index] = suffix(l[index])  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:n + 2]]
    rest = [int(v) for v in data[n + 2:]]
    print(*ring_ways(n, a, q, rest[0::2], rest[1::2]), sep="\n")


main()
