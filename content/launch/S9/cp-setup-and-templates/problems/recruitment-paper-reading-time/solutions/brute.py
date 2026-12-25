import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, total, r = data[at: at + 3]
        at += 3
        items = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(n)]
        at += 2 * n
        best = 0
        for mask in range(1, 1 << n):
            need = r * mask.bit_length()
            marks = 0
            for i in range(n):
                if mask >> i & 1:
                    need += items[i][0]
                    marks += items[i][1]
            if need <= total:
                best = max(best, marks)
        print(best)


main()
