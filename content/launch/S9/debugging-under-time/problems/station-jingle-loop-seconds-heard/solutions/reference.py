import sys


def loop_seconds(n, length, q, ask):
    # length[0..n-1] are the message lengths, ask is a list of (l, r, j). Return a list of q answers.
    before = [0] * (n + 1)
    for i in range(n):
        before[i + 1] = before[i] + length[i]
    period = before[n]

    def heard(x, j):
        rest = x % period - before[j - 1]
        part = min(length[j - 1], max(0, rest))
        return x // period * length[j - 1] + part

    answers = []
    for l, r, j in ask:
        answers.append(heard(r, j) - heard(l - 1, j))  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    length = [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:]]
    ask = [tuple(rest[3 * i:3 * i + 3]) for i in range(q)]
    print(*loop_seconds(n, length, q, ask), sep="\n")


main()
