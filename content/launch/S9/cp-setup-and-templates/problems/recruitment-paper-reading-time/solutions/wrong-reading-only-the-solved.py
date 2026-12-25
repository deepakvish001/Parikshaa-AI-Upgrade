import sys


def best_marks(T, r, a, p):
    # Return the most marks that can be earned on one paper.
    table = [0] * (T + 1)
    best = 0
    for k, (need, marks) in enumerate(zip(a, p), 1):
        need += r
        for c in range(T, need - 1, -1):
            if table[c - need] + marks > table[c]:
                table[c] = table[c - need] + marks
        room = T
        if room >= 0:
            best = max(best, table[room])  # viz: stop
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, T, r = data[at: at + 3]
        at += 3
        rows = data[at: at + 2 * n]
        at += 2 * n
        print(best_marks(T, r, rows[0::2], rows[1::2]))


main()
