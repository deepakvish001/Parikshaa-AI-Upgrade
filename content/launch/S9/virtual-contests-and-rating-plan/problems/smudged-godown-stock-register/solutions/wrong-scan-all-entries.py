import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    seen = [0] + [int(x) for x in data[1:]]
    known = [(k, seen[k]) for k in range(1, n + 1) if seen[k] != -1]
    top = [0] * (n + 1)
    for i in range(1, n + 1):
        ceiling = i
        for k in range(1, n + 1):
            if seen[k] != -1 and seen[k] + abs(i - k) < ceiling:
                ceiling = seen[k] + abs(i - k)
        top[i] = ceiling
    for i in range(1, n + 1):
        if abs(top[i] - top[i - 1]) != 1 or seen[i] not in (-1, top[i]):
            print(-1)
            return
    print(sum(top))


main()
