import sys
from collections import deque


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    vendors = sorted((data[2 + 3 * j: 5 + 3 * j] for j in range(m)), key=lambda row: -row[2])
    owner = {}
    total = 0
    for j, (u, v, f) in enumerate(vendors):
        come = {u: None, v: None}
        line = deque(come)
        while line:
            s = line.popleft()
            if s not in owner:
                while come[s] is not None:
                    back, w = come[s]
                    owner[s] = w
                    s = back
                owner[s] = j
                total += f
                break
            w = owner[s]
            other = vendors[w][0] + vendors[w][1] - s
            if other not in come:
                come[other] = (s, w)
                line.append(other)
    print(total)


main()
