import sys


def count_plans(n, p):
    # p[i] is the home of the parcel on shelf i, 1-indexed. Return the plans modulo 1000000007.
    seen = [False] * (n + 1)
    copies = [0] * (n + 1)
    for start in range(1, n + 1):
        if seen[start]:
            continue
        length = 0
        at = start
        while not seen[at]:
            seen[at] = True
            length += 1
            at = p[at]
        copies[length] += 1  # viz: count
    answer = 1
    for length in range(1, n + 1):
        now = 1
        for total in range(1, copies[length] + 1):
            before, now = 0, 1
            for c in range(1, total + 1):
                before, now = now, length * (now + (c - 1) * before) % 1000000007
        answer = answer * now % 1000000007
    return answer


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(count_plans(n, [0] + d[1:n + 1]))


main()
