import sys


def top_sum(n, k, a):
    # Return the sum of the k largest gcd(a[i], a[j]) over pairs i < j.
    top = max(a)
    freq = [0] * (top + 1)
    for x in a:
        freq[x] += 1
    exact = [0] * (top + 1)
    total = 0
    for d in range(top, 0, -1):
        c = sum(freq[d::d])
        pairs = c * (c - 1) // 2 - sum(exact[2 * d::d])
        exact[d] = pairs
        take = min(k, pairs)
        total += take * d  # viz: take
        k -= take
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:n + 2]]
    print(top_sum(n, k, a))


main()
