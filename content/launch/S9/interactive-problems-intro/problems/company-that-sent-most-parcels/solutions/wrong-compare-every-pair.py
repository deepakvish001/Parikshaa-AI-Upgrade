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
    for a in range(1, n + 1):
        found = [b for b in range(1, n + 1) if b == a or ask(a, b)]
        if 2 * len(found) > n:
            return found[0], len(found)
    cand, balance = 1, 1
    for i in range(2, n + 1):
        if balance == 0:  # viz: vote
            cand, balance = i, 1
        elif ask(cand, i):
            balance += 1
        else:
            balance -= 1
    total, first = 1, cand
    for i in range(1, n + 1):
        if i != cand and ask(cand, i):
            total += 1
            first = min(first, i)
    if 2 * total > n:
        return first, total
    return 0, 0


def main():
    global N, SENDER
    data = sys.stdin.read().split()
    N = int(data[0])
    SENDER = [0] + [int(x) for x in data[1:]]
    print(*big_sender(N))


main()
