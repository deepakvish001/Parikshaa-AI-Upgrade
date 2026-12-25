import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    start = tuple(d[2:2 + n])
    want = {start[b - 1] for b in d[2 + n:2 + n + k]}
    level, seen, steps = [start], {start}, 0
    while True:
        if any(all(s[t - 1] == t for t in want) for s in level):
            print(steps)
            return
        nxt = []
        for s in level:
            for i in range(n):
                for j in range(i):
                    u = list(s)
                    u[i], u[j] = u[j], u[i]
                    u = tuple(u)
                    if u not in seen:
                        seen.add(u)
                        nxt.append(u)
        level = nxt
        steps += 1


main()
