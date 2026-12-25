import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def best_fees(n, vendors):
    # vendors is a list of (u, v, f). Return the largest total fee.
    taken = set()
    total = 0
    for u, v, f in sorted(vendors, key=lambda row: -row[2]):
        for spot in (u, v):
            if spot not in taken:
                taken.add(spot)
                total += f
                break
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(best_fees(n, [data[2 + 3 * j: 5 + 3 * j] for j in range(m)]))


main()
