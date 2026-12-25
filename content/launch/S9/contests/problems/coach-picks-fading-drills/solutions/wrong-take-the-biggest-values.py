import sys


def best_training(v, d, k):
    # Return the largest total for exactly k drills.
    top = sorted(sorted(zip(v, d), reverse=True)[:k], key=lambda x: -x[1])
    return sum(a - b * t for t, (a, b) in enumerate(top))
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
