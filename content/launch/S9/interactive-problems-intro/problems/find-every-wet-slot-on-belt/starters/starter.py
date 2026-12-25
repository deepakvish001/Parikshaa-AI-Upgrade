import sys


asked = 0
N = D = LIMIT = 0
WET = []  # WET[i] is the number of wet slots among 1..i


def scan(l, r):
    # The number of wet slots from l to r.
    global asked
    asked += 1  # viz: scan
    if asked > LIMIT or not 1 <= l <= r <= N:
        print("Too many questions")
        sys.exit(0)
    return WET[r] - WET[l - 1]


def wet_slots(n):
    # Return the list of wet slots in increasing order.
    # TODO: your code here
    return []


def main():
    global N, D, LIMIT, WET
    data = sys.stdin.read().split()
    N, D = int(data[0]), int(data[1])
    WET = [0] * (N + 1)
    for x in data[2:]:
        WET[int(x)] = 1
    for i in range(1, N + 1):
        WET[i] += WET[i - 1]
    LIMIT = 1 + sum(min(2**h, D) for h in range((N - 1).bit_length()))
    # call wet_slots(N) and print
    pass


main()
