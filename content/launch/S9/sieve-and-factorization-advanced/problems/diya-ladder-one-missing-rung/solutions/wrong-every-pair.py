import sys


def main():
    data = sys.stdin.read().split()
    a = sorted(int(x) for x in data[1:])
    plain, skip = [], []
    for i, x in enumerate(a):
        one, two = 1, 1
        for j in range(i):
            y = a[j]
            if x % y:
                continue
            r, count, d = x // y, 0, 2
            while r > 1 and count < 3:
                if d * d > r:
                    d = r
                if r % d == 0:
                    r //= d
                    count += 1
                else:
                    d += 1
            if count == 1:
                one = max(one, plain[j] + 1)
                two = max(two, skip[j] + 1)
            elif count == 2:
                two = max(two, plain[j] + 1)
        plain.append(one)
        skip.append(max(one, two))
    print(max(skip))


main()
