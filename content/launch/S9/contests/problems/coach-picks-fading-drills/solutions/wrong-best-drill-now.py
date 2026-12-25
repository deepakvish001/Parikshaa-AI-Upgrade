import sys


def best_training(v, d, k):
    # Return the largest total for exactly k drills.
    left = list(zip(v, d))
    total = 0
    for t in range(k):
        pick = max(range(len(left)), key=lambda i: left[i][0] - left[i][1] * t)
        total += left[pick][0] - left[pick][1] * t
        left[pick] = left[-1]
        left.pop()
    return total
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
