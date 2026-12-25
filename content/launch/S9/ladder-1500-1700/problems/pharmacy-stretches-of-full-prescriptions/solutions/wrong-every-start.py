import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + k]]
    a = [int(x) for x in data[2 + k:]]
    total = 0
    for i in range(n):
        have = [0] * k
        for j in range(i, n):
            have[a[j] - 1] += 1
            t = have[0] // w[0]
            if t >= 1 and all(have[x] == t * w[x] for x in range(k)):
                total += 1
    print(total)


main()
