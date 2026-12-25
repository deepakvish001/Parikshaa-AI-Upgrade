import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2 : 2 + n]]
    for _ in range(60):
        window = sum(a[:k])
        worst, at = window, 0
        for s in range(1, n):
            window += a[(s + k - 1) % n] - a[s - 1]
            if window < worst:
                worst, at = window, s
        if worst >= 0:
            break
        for j in range(k):
            a[(at + j) % n] = -a[(at + j) % n]
    print(sum(a))


main()
