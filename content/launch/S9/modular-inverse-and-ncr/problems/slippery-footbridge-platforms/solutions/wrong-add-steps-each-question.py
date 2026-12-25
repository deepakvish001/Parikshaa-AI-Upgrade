import sys


def walk_times(n, a, b, left, right):
    # Platform i is crossed with probability a[i]/b[i]. Return the expected minutes of each question, mod 1000000007.
    mod = 1000000007
    total = [0] * (n + 1)
    step = 0
    for i in range(n):
        step = (b[i] + (b[i] - a[i]) * step) * pow(a[i], mod - 2, mod) % mod
        total[i + 1] = (total[i] + step) % mod  # viz: step
    answers = []
    for l, r in zip(left, right):
        step, out = 0, 0
        for i in range(r):
            step = (b[i] + (b[i] - a[i]) * step) * pow(a[i], mod - 2, mod) % mod
            if i >= l:
                out = (out + step) % mod
        answers.append(out)
    return answers


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    pairs = data[2:2 + 2 * n]
    asks = data[2 + 2 * n:]
    print("\n".join(map(str, walk_times(n, pairs[0::2], pairs[1::2], asks[0::2], asks[1::2]))))


main()
