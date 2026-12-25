import sys


def best_training(v, d, k):
    # Return the largest total for exactly k drills.
    a = sorted(zip(d, v), reverse=True)
    sys.setrecursionlimit(10000)

    def go(i, j):
        if j == k:
            return 0
        if i == len(a):
            return -10**18
        return max(go(i + 1, j), a[i][1] - a[i][0] * j + go(i + 1, j + 1))

    return go(0, 0)
    low = -10**18
    best = [0] + [low] * k
    taken = 0
    for drop, value in sorted(zip(d, v), reverse=True):
        taken = min(k, taken + 1)  # viz: drill
        for j in range(taken, 0, -1):
            score = best[j - 1] + value - drop * (j - 1)
            if score > best[j]:
                best[j] = score
    return best[k]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_training(data[2::2], data[3::2], data[1]))


main()
