import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    memo = {}

    def moves(state):
        for i, x in enumerate(state):
            bits = [1 << b for b in range(x.bit_length()) if x >> b & 1]
            for u in range(len(bits)):
                yield i, x - bits[u]
                for v in range(u + 1, len(bits)):
                    yield i, x - bits[u] - bits[v]

    def wins(state):
        key = tuple(sorted(state))
        if key not in memo:
            memo[key] = any(not wins(state[:i] + [y] + state[i + 1:]) for i, y in moves(state))
        return memo[key]

    print(sum(not wins(a[:i] + [y] + a[i + 1:]) for i, y in moves(a)))


main()
