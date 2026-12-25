import sys
from itertools import combinations
from collections import deque


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, e = data[0], data[1]
    d = data[2: 2 + n]
    built = data[2 + n: 2 + n + e]
    near = [[] for _ in range(n + 1)]
    rest = data[2 + n + e:]
    for u, v in zip(rest[0::2], rest[1::2]):
        near[u].append(v)
        near[v].append(u)

    def good(booths):
        far = [n + n] * (n + 1)
        line = deque(booths)
        for b in booths:
            far[b] = 0
        while line:
            x = line.popleft()
            for y in near[x]:
                if far[y] > far[x] + 1:
                    far[y] = far[x] + 1
                    line.append(y)
        return all(far[i] <= d[i - 1] for i in range(1, n + 1))

    free = [i for i in range(1, n + 1) if i not in built]
    for size in range(len(free) + 1):
        for extra in combinations(free, size):
            if good(built + list(extra)):
                print(size)
                return


main()
