import sys
import heapq


def sheet_area(sheets, k):
    # sheets[i] = (x, y). Return the area under at least k sheets.
    order = sorted(sheets, reverse=True)
    top = []
    area = 0
    for i, (x, y) in enumerate(order):
        if y not in top:
            heapq.heappush(top, y)
        if len(top) > k:
            heapq.heappop(top)
        left = order[i + 1][0] if i + 1 < len(order) else 0
        if len(top) == k:
            area += (x - left) * top[0]  # viz: strip
    return area


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    sheets = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    print(sheet_area(sheets, k))


main()
