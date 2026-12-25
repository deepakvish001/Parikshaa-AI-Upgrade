import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    codes = data[2:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            a, b = codes[i], codes[j]
            bad = [p for p in range(k) if a[p] != b[p]]
            if len(bad) == 1:
                total += 1
            elif len(bad) == 2:
                p, q = bad
                if q == p + 1 and a[p] == b[q] and a[q] == b[p]:
                    total += 1
    print(total)


main()
