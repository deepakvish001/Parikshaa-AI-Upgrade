import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(v) for v in data[2::2]]
    b = [int(v) for v in data[3::2]]
    label = list(range(n + 1))
    for j in range(m):
        old, new = label[a[j]], label[b[j]]
        if old != new:
            for v in range(n + 1):
                if label[v] == old:
                    label[v] = new
    odd = [0] * (n + 1)
    for j in range(m):
        odd[label[a[j]]] ^= 1
    print(n - sum(odd))


main()
