import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    w = data[2:]
    used = [False] * n
    total = 0
    for i in sorted(range(n), key=lambda i: -w[i]):
        if total + w[i] <= c and not used[i - 1] and not used[(i + 1) % n]:
            used[i] = True
            total += w[i]
    print(total)


main()
