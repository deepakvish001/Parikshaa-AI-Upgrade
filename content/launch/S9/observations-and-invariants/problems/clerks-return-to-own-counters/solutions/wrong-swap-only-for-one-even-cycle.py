import sys


def restore_counters(p):
    # p[i - 1] is the clerk at counter i. Return (swaps, rotations).
    n = len(p)
    seen = [False] * n
    odd = 0
    even = 0
    for start in range(n):
        if not seen[start]:
            length = 0
            at = start
            while not seen[at]:
                seen[at] = True
                length += 1
                at = p[at] - 1
            if length % 2:
                odd += 1
            else:
                even += 1
            swaps = even % 2  # viz: cycle
    swaps = 1 if even == 1 else 0
    return swaps, (n - odd - 2 * swaps) // 2


def main():
    data = sys.stdin.read().split()
    print(*restore_counters([int(x) for x in data[1:]]))


main()
