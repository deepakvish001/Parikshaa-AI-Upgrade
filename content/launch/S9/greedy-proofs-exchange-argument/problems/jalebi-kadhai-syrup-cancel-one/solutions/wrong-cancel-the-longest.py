import sys


def best_cancel(fry, soak):
    n = len(fry)
    order = sorted(range(n), key=lambda i: (0, fry[i]) if fry[i] <= soak[i] else (1, -soak[i]))
    rest = sum(soak)
    fried = 0
    value = []
    for i in order:
        fried += fry[i]
        value.append(fried + rest)  # viz: corner
        rest -= soak[i]
    after = [0] * (n + 1)
    for k in range(n - 1, -1, -1):
        after[k] = max(after[k + 1], value[k])
    before = 0
    best = None
    for k, i in enumerate(order):
        finish = 0
        if k > 0:
            finish = before - soak[i]
        if k < n - 1:
            finish = max(finish, after[k + 1] - fry[i])
        if i == max(range(n), key=lambda j: (fry[j] + soak[j], -j)):
            best = (finish, i + 1)
        before = max(before, value[k])
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_cancel(data[1::2], data[2::2]))


main()
