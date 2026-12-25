import sys


def extra_powder(m, x, r):
    # cracker i is at x[i] with reach r[i]. Return the smallest B.
    order = sorted(range(len(x)), key=lambda i: x[i])
    gaps = []
    reach = x[order[0]] + r[order[0]]  # viz: first
    for k in range(1, len(order)):
        i = order[k]
        if x[i] > reach:
            gaps.append(x[i] - reach)
        reach = max(reach, x[i] + r[i])  # viz: next
    gaps.sort(reverse=True)
    return gaps[m - 1] if len(gaps) >= m else 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(extra_powder(data[1], data[2::2], data[3::2]))


main()
