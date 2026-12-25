import sys
from bisect import bisect_right
from itertools import accumulate


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    h = data[2:n + 2]
    r = data[n + 2:]
    reach_of_three = list(accumulate((min(h[i:i + 3]) for i in range(n - 2)), max))
    by_height = sorted(range(n), key=lambda i: h[i])
    tree = [0] * (n + 1)
    answer = [0] * q
    added = 0
    for j in sorted(range(q), key=lambda j: r[j]):
        while added < n and h[by_height[added]] <= r[j]:
            x = by_height[added] + 1
            while x <= n:
                tree[x] += 1
                x += x & -x
            added += 1
        k = bisect_right(reach_of_three, r[j])
        x = k + 3 if k < len(reach_of_three) else n
        while x > 0:
            answer[j] += tree[x]
            x -= x & -x
    print(*answer)


main()
