import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    p = [x - 1 for x in data[1:]]
    beds = list(range(n))
    met = set()
    while True:
        for x in range(n - 1):
            u, v = beds[x], beds[x + 1]
            met.add((min(u, v), max(u, v)))
        moved = [0] * n
        for i in range(n):
            moved[p[i]] = beds[i]
        beds = moved
        if beds == list(range(n)):
            break
    print(len(met))


main()
