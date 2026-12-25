import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, size = data[0], data[1]
    c = data[2:2 + n]
    count = 0
    for mask in range(1 << (n - 1)):
        start = 0
        good = True
        for i in range(n):
            if i == n - 1 or mask >> i & 1:
                part = c[start:i + 1]
                if len(part) < size or len(set(part)) < len(part):
                    good = False
                    break
                start = i + 1
        count += good
    print(count % 1000000007)


main()
