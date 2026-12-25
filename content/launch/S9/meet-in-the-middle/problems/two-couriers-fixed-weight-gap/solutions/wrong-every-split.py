import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    w = data[2:]
    best = [-1]

    def walk(i, gap, total):
        if i == n:
            if gap == d and total > best[0]:
                best[0] = total
            return
        walk(i + 1, gap, total)
        walk(i + 1, gap - w[i], total + w[i])
        walk(i + 1, gap + w[i], total + w[i])

    walk(0, 0, 0)
    print(best[0])


main()
