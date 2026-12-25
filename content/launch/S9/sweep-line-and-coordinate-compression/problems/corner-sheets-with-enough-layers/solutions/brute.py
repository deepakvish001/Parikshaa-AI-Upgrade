import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    sheets = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    cuts = sorted({0} | {x for x, _ in sheets})
    area = 0
    for left, right in zip(cuts, cuts[1:]):
        heights = sorted((y for x, y in sheets if x >= right), reverse=True)
        if len(heights) >= k:
            area += (right - left) * heights[k - 1]
    print(area)


main()
