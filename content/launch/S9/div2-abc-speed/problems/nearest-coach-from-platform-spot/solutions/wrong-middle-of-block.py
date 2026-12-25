import sys


def nearest_coach(n, L, g, s, x):
    # Coach i covers [s + (i - 1) * (L + g), that + L]. Return (coach, distance).
    if x <= s:
        return 1, s - x
    block = L + g  # viz: size
    full = (x - s) // block  # viz: which
    if full >= n - 1:
        return n, max(0, x - (s + (n - 1) * block + L))
    offset = (x - s) % block  # viz: where
    if offset <= L:
        return full + 1, 0
    behind = offset - L  # viz: behind
    ahead = block - offset  # viz: ahead
    if 2 * offset <= block:
        return full + 1, behind
    return full + 2, ahead


def main():
    n, L, g, s, x = map(int, sys.stdin.read().split())
    print(*nearest_coach(n, L, g, s, x))


main()
