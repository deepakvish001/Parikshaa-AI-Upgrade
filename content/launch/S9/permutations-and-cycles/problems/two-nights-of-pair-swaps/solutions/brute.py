import sys


def nights(left):
    if not left:
        yield []
        return
    first, rest = left[0], left[1:]
    yield from nights(rest)
    for k in range(len(rest)):
        for more in nights(rest[:k] + rest[k + 1:]):
            yield [(first, rest[k])] + more


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    p = d[1:n + 1]
    total = 0
    for pairs in nights(list(range(n))):
        now = p[:]
        for a, b in pairs:
            now[a], now[b] = now[b], now[a]
        if all(now[now[i] - 1] == i + 1 for i in range(n)):
            total += 1
    print(total % 1000000007)


main()
