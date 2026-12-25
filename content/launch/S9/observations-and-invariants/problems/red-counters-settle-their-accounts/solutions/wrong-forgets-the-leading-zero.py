import sys


def settle(balance):
    # Return [number of picks, then the final balances].
    total = [0]
    for x in balance:
        total.append(total[-1] + x)
    order = sorted(total)
    rank = {}
    for i, v in enumerate(order, 1):
        rank[v] = i
    size = len(order)
    tree = [0] * (size + 1)
    picks = 0
    for seen, v in enumerate(total[1:]):
        r = rank[v]
        i = r
        below = 0
        while i:
            below += tree[i]
            i &= i - 1
        picks += seen - below  # viz: total
        i = r
        while i <= size:
            tree[i] += 1
            i += i & -i
    rest = sorted(total[1:])
    return [picks, rest[0]] + [rest[i + 1] - rest[i] for i in range(len(rest) - 1)]


def main():
    data = sys.stdin.read().split()
    balance = [int(x) for x in data[1:]]
    print(*settle(balance))


main()
