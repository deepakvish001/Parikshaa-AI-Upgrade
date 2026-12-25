import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    w = data[2:]
    best = [0]

    def walk(i, total, previous, first):
        if i >= n:
            if total <= c and total > best[0]:
                best[0] = total
            return
        walk(i + 1, total, False, first)
        if not previous and not (i == n - 1 and first):
            walk(i + 1, total + w[i], True, first or i == 0)

    walk(0, 0, False, False)
    print(best[0])


main()
