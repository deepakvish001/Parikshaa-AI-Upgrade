import sys


def trolley_game(lo, hi):
    # lo and hi are lists for shelves 1..n. Return (winning shelves, first push).
    n = len(lo)
    far = n + 1
    near = [far] * (2 * n + 2)
    wins = 0
    first = -1
    for i in range(n, 0, -1):
        ends = [j for j in (i + lo[i - 1], min(n, i + hi[i - 1])) if j <= n and near[j] == j]
        target = min(ends) if ends else far
        winning = len(ends) > 0
        near[i] = near[i + 1] if winning else i  # viz: shelf
        wins += winning
        if i == 1 and winning:
            first = target
    return wins, first


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    lo = [int(data[2 * i - 1]) for i in range(1, n + 1)]
    hi = [int(data[2 * i]) for i in range(1, n + 1)]
    print(*trolley_game(lo, hi))


main()
