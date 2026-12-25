import sys


MOD = 998244353


def seen_total(n, h):
    top = max(h)

    def blockers(row):
        tree = [0] * (top + 1)
        result = []
        for seen, x in enumerate(row):
            i = x - 1
            smaller = 0
            while i > 0:
                smaller += tree[i]
                i &= i - 1
            result.append(seen - smaller)
            i = x
            while i <= top:
                tree[i] += 1
                i += i & -i
        return result

    left = blockers(h)
    right = blockers(h[::-1])[::-1]
    power = [1] * n
    for i in range(1, n):
        power[i] = power[i - 1] * 2 % MOD
    total = 0
    for gl, gr in zip(left, right):
        total = (total + power[n - 1 - gl] + power[n - 1 - gr] - power[n - 1 - gl - gr]) % MOD  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(seen_total(data[0], data[1:]))


main()
