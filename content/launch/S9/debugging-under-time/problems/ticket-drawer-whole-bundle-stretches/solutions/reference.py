import sys


def bundle_stretches(n, shortest, m, a):
    # Count the stretches of length >= shortest whose sum is divisible by m.
    rem = [0]
    for x in a:
        rem.append((rem[-1] + x) % m)
    seen = {}
    total = 0
    for j in range(shortest, n + 1):
        old = rem[j - shortest]
        seen[old] = seen.get(old, 0) + 1
        total += seen.get(rem[j], 0)  # viz: end
    return total


def main():
    data = sys.stdin.read().split()
    n, shortest, m = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    print(bundle_stretches(n, shortest, m, a))


main()
