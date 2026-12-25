import sys


def same_coach(n, c, left, right):
    # left[k] and right[k] are the block of draw k (1-based). Return the list of answers.
    mod = 1000000007
    total = [0] * (n + 1)
    square = [0] * (n + 1)
    for i, x in enumerate(c):
        total[i + 1] = total[i] + x
        square[i + 1] = square[i] + x * x
    answers = []
    for l, r in zip(left, right):
        t = total[r] - total[l - 1]
        s = square[r] - square[l - 1]
        answers.append(-1 if t < 2 else (s - t) * pow(t * (t - 1), mod - 2, mod) % mod)  # viz: draw
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + n]]
    rest = data[2 + n:]
    left = [int(x) for x in rest[0::2]]
    right = [int(x) for x in rest[1::2]]
    print("\n".join(map(str, same_coach(n, c, left, right))))


main()
