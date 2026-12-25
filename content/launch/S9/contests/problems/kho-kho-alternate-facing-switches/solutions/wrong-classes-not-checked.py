import sys


def min_switches(facing, k):
    best = -1
    for first in (0, 1):
        balance = [0] * k
        total = 0
        for i in range(len(facing)):
            have = 1 if facing[i] == "R" else 0
            want = (i + first) % 2
            balance[i % k] += have - want
            total += abs(balance[i % k])  # viz: walk
        if sum(balance) == 0 and (best < 0 or total < best):
            best = total
    return best


def main():
    data = sys.stdin.read().split()
    print(min_switches(data[2], int(data[1])))


main()
