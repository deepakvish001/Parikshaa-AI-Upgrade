import sys


asked = 0
N = 0
SENDER = []


def ask(i, j):
    # 1 if parcels i and j have the same sender, else 0.
    global asked
    asked += 1
    if asked > 2 * (N - 1) or i == j or not (1 <= i <= N and 1 <= j <= N):
        print("Too many questions")
        sys.exit(0)
    return 1 if SENDER[i] == SENDER[j] else 0


def big_sender(n):
    # Return (smallest parcel of the sender with more than n / 2 parcels, its count), or (0, 0).
    # TODO: your code here
    return 0, 0


def main():
    global N, SENDER
    data = sys.stdin.read().split()
    N = int(data[0])
    SENDER = [0] + [int(x) for x in data[1:]]
    # call big_sender(N) and print
    pass


main()
