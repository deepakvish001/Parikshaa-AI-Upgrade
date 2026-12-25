import sys


def fastest_train(n, dist, secs):
    # dist and secs are lists of length n. Return (run number from 1, how many runs share its speed).
    best, same = 0, 0
    for i in range(n):
        left = dist[i] // secs[i]
        right = dist[best] // secs[best]
        if left > right:  # viz: compare
            best, same = i, 1
        elif left == right:
            same += 1
    return best + 1, same


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    dist = [int(x) for x in data[1:2 * n + 1:2]]
    secs = [int(x) for x in data[2:2 * n + 2:2]]
    print(*fastest_train(n, dist, secs))


main()
