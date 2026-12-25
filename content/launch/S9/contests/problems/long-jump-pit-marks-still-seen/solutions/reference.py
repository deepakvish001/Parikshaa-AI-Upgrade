import sys


def visible_cells(n, w, x):
    # x[i] is the first cell of the mark of jump i. Return the visible cells of every jump.
    order = sorted(range(n), key=lambda i: (x[i], i))
    before = [-1] * n
    after = [-1] * n
    for k in range(1, n):
        before[order[k]] = order[k - 1]
        after[order[k - 1]] = order[k]
    answer = []
    for i in range(n):
        low, high = x[i], x[i] + w
        p, s = before[i], after[i]
        if p >= 0:
            low = max(low, x[p] + w)
        if s >= 0:
            high = min(high, x[s])
        answer.append(max(0, high - low))  # viz: look
        if p >= 0:
            after[p] = s
        if s >= 0:
            before[s] = p
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*visible_cells(data[0], data[1], data[2:]))


main()
