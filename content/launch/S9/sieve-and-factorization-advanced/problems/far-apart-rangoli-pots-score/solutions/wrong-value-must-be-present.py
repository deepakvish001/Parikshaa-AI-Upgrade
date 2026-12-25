import sys


def best_score(n, a):
    # Return the largest gcd(a[i], a[j]) * (j - i) over pairs i < j.
    top = max(a)
    first = [n] * (top + 1)
    last = [-1] * (top + 1)
    for i in range(n - 1, -1, -1):
        first[a[i]] = i
    for i in range(n):
        last[a[i]] = i
    best = 0
    for d in range(1, top + 1):
        if last[d] < 0:
            continue
        low = min(first[d::d])
        high = max(last[d::d])
        if d * (high - low) > best:  # viz: try
            best = d * (high - low)
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:n + 1]]
    print(best_score(n, a))


main()
