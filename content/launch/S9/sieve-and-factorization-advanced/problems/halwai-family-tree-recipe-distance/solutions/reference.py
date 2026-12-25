import sys


def tree_distance(q, a, b):
    # a[i], b[i] are the two recipes of pair i. Return a list of q step counts.
    top = 10 ** 6
    spf = list(range(top + 1))
    for p in range(1000, 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, top + 1, p))

    def factors(x):
        out = []
        while x > 1:
            out.append(spf[x])
            x //= spf[x]
        return out

    answers = []
    for i in range(q):
        first = factors(a[i])
        second = factors(b[i])
        same = 0
        while same < len(first) and same < len(second) and first[-1 - same] == second[-1 - same]:
            same += 1  # viz: share
        answers.append(len(first) + len(second) - 2 * same)  # viz: pair
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    q = data[0]
    print(*tree_distance(q, data[1::2], data[2::2]), sep="\n")


main()
