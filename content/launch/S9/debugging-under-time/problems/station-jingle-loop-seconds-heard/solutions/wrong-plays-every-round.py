import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    length = [int(x) for x in data[2:2 + n]]
    at = 2 + n
    for _ in range(q):
        l, r, j = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        total, start, i = 0, 1, 0
        while start <= r:
            end = start + length[i] - 1
            if i == j - 1:
                overlap = min(end, r) - max(start, l) + 1
                if overlap > 0:
                    total += overlap
            start = end + 1
            i = (i + 1) % n
        print(total)


main()
