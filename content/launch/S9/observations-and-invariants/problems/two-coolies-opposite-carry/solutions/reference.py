import sys


def solo_carries(a, b):
    # a[i], b[i] are the bags of coach i now and wanted. Return the cost, or -1.
    n = len(a)
    total = 0
    shift = 0
    for i in range(n):
        total += b[i] - a[i]
        shift = (shift + i * (b[i] - a[i])) % n  # viz: coach
    if total != 0:
        return -1
    return min(shift, n - shift)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(solo_carries(data[1:n + 1], data[n + 1:]))


main()
