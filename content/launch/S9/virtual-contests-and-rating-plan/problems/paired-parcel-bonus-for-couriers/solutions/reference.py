import sys


def happy_couriers(n, m, a, b):
    # Parcel j goes to courier a[j] or b[j] (0-based arrays). Return the most bonuses.
    parent = list(range(n + 1))

    def find(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    for j in range(m):
        x, y = find(a[j]), find(b[j])
        parent[x] = y  # viz: join
    odd = [0] * (n + 1)
    for j in range(m):
        root = find(a[j])
        odd[root] ^= 1  # viz: count
    return n - sum(odd)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(v) for v in data[2::2]]
    b = [int(v) for v in data[3::2]]
    print(happy_couriers(n, m, a, b))


main()
