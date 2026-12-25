import sys


def can_still_win(n, b, c, m):
    # Lists are 0-based: athlete i has bib i + 1. Return the bibs that can still win, in order.
    lead = 0
    for i in range(1, n):
        if (b[i], c[i]) > (b[lead], c[lead]):
            lead = i
    top = (b[lead], c[lead])
    found = []
    for i in range(n):
        if m[i] >= b[i]:
            pair = (m[i], b[i])
        else:
            pair = (b[i], max(c[i], m[i]))
        if i == lead or pair > top or (pair == top and i < lead):  # viz: check
            found.append(i + 1)
    return found


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    found = can_still_win(n, data[1::3], data[2::3], data[3::3])
    print(len(found))
    print(*found)


main()
