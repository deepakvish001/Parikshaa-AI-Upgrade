import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = [-1] + [x - 1 for x in data[1:n]]
    start = tuple(data[n:2 * n])
    memo = {}

    def nexts(state):
        for v in range(1, n):
            for t in range(1, state[v] + 1):
                new = list(state)
                new[v] -= t
                new[up[v]] += t
                if up[v] == 0:
                    new[0] = 0
                new[0] = 0
                yield tuple(new)

    def wins(state):
        if state not in memo:
            memo[state] = any(not wins(s) for s in nexts(state))
        return memo[state]

    start = (0,) + start[1:]
    print(sum(1 for s in nexts(start) if not wins(s)))


main()
