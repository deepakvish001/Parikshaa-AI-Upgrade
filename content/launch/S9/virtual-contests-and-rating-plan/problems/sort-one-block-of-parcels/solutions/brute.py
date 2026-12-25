import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    rows = {tuple(a)}
    for i in range(n):
        for j in range(i + 1, n + 1):
            rows.add(tuple(a[:i] + sorted(a[i:j]) + a[j:]))
    print(len(rows))


main()
