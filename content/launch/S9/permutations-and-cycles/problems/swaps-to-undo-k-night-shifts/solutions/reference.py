import sys
from math import gcd


def swaps_needed(n, p, ks):
    # p[i] is given for i = 1..n. Return one answer for each k in ks.
    done = [False] * (n + 1)
    count = [0] * (n + 1)
    for start in range(1, n + 1):
        if done[start]:
            continue
        at, length = start, 0
        while not done[at]:
            done[at] = True
            at = p[at]
            length += 1  # viz: walk
        count[length] += 1
    groups = [(x, count[x]) for x in range(1, n + 1) if count[x]]
    answer = []
    for k in ks:
        answer.append(n - sum([c * gcd(x, k) for x, c in groups]))  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [0] + [int(x) for x in data[2:n + 2]]
    ks = [int(x) for x in data[n + 2:]]
    print(*swaps_needed(n, p, ks))


main()
