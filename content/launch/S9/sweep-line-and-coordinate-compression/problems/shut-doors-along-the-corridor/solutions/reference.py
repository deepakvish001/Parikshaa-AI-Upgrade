import sys
import bisect


def arrivals(L, doors, starts):
    # doors[i] = (p, a, b) by position. Return the arrival minute of every start.
    points = sorted(set(starts) | {b - p for p, a, b in doors})
    size = len(points)
    stamp = [0] * (2 * size)
    value = [0] * (2 * size)

    def read(i):
        node, newest, result = i + size, 0, points[i]
        while node:
            if stamp[node] > newest:
                newest, result = stamp[node], value[node]
            node >>= 1
        return result

    step = 0
    for p, a, b in reversed(doors):
        low = bisect.bisect_left(points, a - p)
        high = bisect.bisect_left(points, b - p)
        target = read(high)
        step += 1  # viz: door
        left, right = low + size, high + size
        while left < right:
            if left & 1:
                stamp[left], value[left] = step, target
                left += 1
            if right & 1:
                right -= 1
                stamp[right], value[right] = step, target
            left >>= 1
            right >>= 1
    result = []
    for s in starts:
        i = bisect.bisect_left(points, s)
        result.append(read(i) + L)  # viz: porter
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    L, n, q = data[:3]
    doors = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(n)]
    print(*arrivals(L, doors, data[3 + 3 * n:]))


main()
