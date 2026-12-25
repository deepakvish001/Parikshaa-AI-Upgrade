import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    p = [0] + d[2:n + 2]
    for j in range(q):
        a, x, b, y = d[n + 2 + 4 * j:n + 6 + 4 * j]
        answer = -1
        for t in range(n * n + 1):
            if a == x and b == y:
                answer = t
                break
            a, b = p[a], p[b]
        print(answer)


main()
