import sys


asked = 0
N = K = J = S = LIMIT = 0


def ask(i):
    # The code of the carton in slot i (1 <= i <= N). Every call is counted.
    global asked
    asked += 1
    if asked > LIMIT or i < 1 or i > N:
        print("Too many questions")
        sys.exit(0)
    t = i - 1
    short = N % K
    if t < J * K:
        block = t // K
    elif t < J * K + short:
        block = J
    else:
        block = J + 1 + (t - J * K - short) // K
    return 3 * block + 1 + block * S % 3


def short_run(n, k):
    # Return (code, first_slot) of the code with fewer than k cartons.
    # TODO: your code here
    return 0, 0


def main():
    global N, K, J, S, LIMIT
    N, K, J, S = map(int, sys.stdin.read().split())
    groups = (N + K - 1) // K
    LIMIT = 2 * (groups - 1).bit_length() + 1
    # call short_run(N, K) and print
    pass


main()
