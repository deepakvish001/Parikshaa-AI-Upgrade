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
    # TODO: your code here
    return 0, 0


def main():
    global N, P, A, B, S
    N, P, A, B, S = map(int, sys.stdin.read().split())
    # call heaviest_shelf(N) and print
    pass


main()
