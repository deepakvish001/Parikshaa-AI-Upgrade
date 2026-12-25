import sys


asked = 0
N = P = A = B = S = 0
TOP = 2 * 10**9


def ask(i):
    # The load of shelf i. At most 29 calls.
    global asked
    asked += 1  # viz: ask
    if asked > 29 or not 1 <= i <= N:
        print("Too many questions")
        sys.exit(0)
    if i == P:
        return TOP
    if i < P:
        return TOP - A * (P - i) - i * S % A
    return TOP - B * (i - P) - i * S % B


def heaviest_shelf(n):
    # Return (shelf, load) of the heaviest shelf.
    lo, hi = 1, n
    while hi - lo > 2:
        third = (hi - lo) // 3
        if ask(lo + third) < ask(hi - third):
            lo = lo + third + 1
        else:
            hi = hi - third - 1
    return max(((i, ask(i)) for i in range(lo, hi + 1)), key=lambda t: t[1])

    def read(x):
        return ask(x) if x <= n else -x

    fib = [0, 1]
    while fib[-1] < n + 1:
        fib.append(fib[-1] + fib[-2])
    k = len(fib) - 1
    lo = 0  # the answer is strictly between lo and lo + fib[k]
    x, y = fib[k - 2], fib[k - 1]
    at_x, at_y = read(x), read(y)
    while k > 4:
        k -= 1
        if at_x < at_y:
            lo = x
            x, at_x = y, at_y
            y = lo + fib[k - 1]
            at_y = read(y)
        else:
            y, at_y = x, at_x
            x = lo + fib[k - 2]
            at_x = read(x)
    return (x, at_x) if at_x > at_y else (y, at_y)


def main():
    global N, P, A, B, S
    N, P, A, B, S = map(int, sys.stdin.read().split())
    print(*heaviest_shelf(N))


main()
