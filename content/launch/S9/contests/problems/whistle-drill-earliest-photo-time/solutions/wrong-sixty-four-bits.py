import sys
from math import gcd


def earliest_whistle(n, p, s, t):
    # p[i] (0-based) is where the athlete on spot i runs. Return the number of whistles, or -1.
    seen = [False] * n
    k, step = 0, 1
    for start in range(n):
        if seen[start]:
            continue
        loop = []
        i = start
        while not seen[i]:
            seen[i] = True  # viz: walk
            loop.append(i)
            i = p[i]
        size = len(loop)
        word = [s[j] for j in loop]
        fail = [0] * size
        m = 0
        for j in range(1, size):
            while m and word[j] != word[m]:
                m = fail[m - 1]
            if word[j] == word[m]:
                m += 1
            fail[j] = m
        period = size - fail[-1]
        if size % period:
            period = size
        first, m = -1, 0
        for j in range(2 * size - 1):
            letter = t[loop[j % size]]
            while m and letter != word[m]:
                m = fail[m - 1]
            if letter == word[m]:
                m += 1
            if m == size:
                first = j - size + 1
                break
        if first < 0:
            return -1
        first %= period
        have, move = k % period, step % period
        x = 0
        while x < period and (have + x * move) % period != first:
            x += 1
        if x == period:
            return -1
        k += x * step
        step *= period // gcd(move, period)  # viz: merge
    return k % (2 ** 64)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [int(x) - 1 for x in data[1:n + 1]]
    print(earliest_whistle(n, p, data[n + 1], data[n + 2]))


main()
