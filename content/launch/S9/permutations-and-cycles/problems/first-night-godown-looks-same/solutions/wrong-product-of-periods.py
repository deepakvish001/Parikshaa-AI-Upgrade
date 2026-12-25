import sys


def same_look(n, p, c):
    # p[i] and c[i] are 1-indexed, index 0 is unused. Return the nights modulo 1000000007.
    small = [0] * (n + 1)
    for d in range(2, n + 1):
        if small[d] == 0:
            for m in range(d, n + 1, d):
                if small[m] == 0:
                    small[m] = d
    best = [1] * (n + 1)
    seen = [False] * (n + 1)
    for start in range(1, n + 1):
        if seen[start]:
            continue
        word = []
        at = start
        while not seen[at]:
            seen[at] = True
            word.append(c[at])  # viz: walk
            at = p[at]
        size = len(word)
        fail = [0] * size
        k = 0
        for i in range(1, size):
            while k and word[i] != word[k]:
                k = fail[k - 1]
            if word[i] == word[k]:
                k += 1
            fail[i] = k
        period = size - fail[-1]
        if size % period:
            period = size
        while period > 1:
            q = small[period]
            power = 1
            while period % q == 0:
                period //= q
                power *= q
            best[q] = best[q] * power % 1000000007
    answer = 1
    for value in best:
        answer = answer * value % 1000000007
    return answer


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(same_look(n, [0] + d[1:n + 1], [0] + d[n + 1:2 * n + 1]))


main()
