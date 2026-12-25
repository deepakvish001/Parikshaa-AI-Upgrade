import sys


def kth_average(n, L, k, score):
    def at_least(x):
        prefix = [0.0]
        total = 0
        for i, s in enumerate(score):
            total += s
            prefix.append(total - x * (i + 1))
        seen = []
        pairs = 0
        for j in range(L, n + 1):
            if j > L:
                insort(seen, prefix[j - L - 1])
            pairs += bisect_right(seen, prefix[j])
        return pairs

    low, high = 0.0, 1001.0
    while high - low > 1e-7:
        mid = (low + high) / 2
        many = at_least(mid)
        if many >= k:
            low = mid  # viz: up
        else:
            high = mid  # viz: down
    return low


def main():
    data = sys.stdin.read().split()
    n, L, k = int(data[0]), int(data[1]), int(data[2])
    print("%.6f" % kth_average(n, L, k, [int(x) for x in data[3:3 + n]]))


from bisect import bisect_right, insort
main()
