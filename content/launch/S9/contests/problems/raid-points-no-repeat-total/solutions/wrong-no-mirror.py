import sys


def build_sheet(n, k, s):
    # Return a list of n targets, or [] when there is no sheet.
    if k == 1:
        return [1] if n == 1 and s == 1 else []
    low = n + n // 2
    total = n * (k + 1)
    if s < low or s > n // 2 * k + (n - n // 2) * (k - 1):
        return []
    mirrored = False
    if mirrored:
        s = total - s
    sheet = [1 + i % 2 for i in range(n)]
    extra = s - low
    for start in (1, 0):
        for i in range(start, n, 2):
            add = min(extra, k - 2)
            sheet[i] += add  # viz: raise
            extra -= add
    if mirrored:
        sheet = [k + 1 - x for x in sheet]
    return sheet


def main():
    n, k, s = map(int, sys.stdin.read().split())
    sheet = build_sheet(n, k, s)
    print(" ".join(map(str, sheet)) if sheet else -1)


main()
