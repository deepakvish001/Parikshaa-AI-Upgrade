import sys


def heights_cleared(n, h, q, r):
    # h is the plan in order, r the reaches. Return how many heights each athlete clears.
    tall = sorted(range(n), key=lambda i: -h[i])
    none = n + 1
    a = b = c = none
    answer = [0] * q
    added = 0
    for j in sorted(range(q), key=lambda j: -r[j]):
        while added < n and h[tall[added]] >= r[j]:
            at = tall[added] + 1
            added += 1  # viz: add
            if at < a:
                a, b, c = at, a, b
            elif at < b:
                b, c = at, b
            elif at < c:
                c = at
        answer[j] = c - 3 if c < none else n - (a < none) - (b < none)  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    print(*heights_cleared(n, data[2:n + 2], q, data[n + 2:]))


main()
