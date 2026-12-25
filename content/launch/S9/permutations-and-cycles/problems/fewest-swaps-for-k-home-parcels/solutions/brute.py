import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    start = tuple(int(x) for x in data[2:])
    seen = {start}
    level = [start]
    swaps = 0
    while True:
        for s in level:
            if sum(1 for i in range(n) if s[i] == i + 1) >= k:
                print(swaps)
                return
        nxt = []
        for s in level:
            for i in range(n):
                for j in range(i + 1, n):
                    t = list(s)
                    t[i], t[j] = t[j], t[i]
                    t = tuple(t)
                    if t not in seen:
                        seen.add(t)
                        nxt.append(t)
        level = nxt
        swaps += 1


main()
