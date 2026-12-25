import sys


def main():
    data = sys.stdin.read().split()
    lot = [int(x) for x in data[1:int(data[0]) + 1]]
    top = max(lot)
    count = [0] * (top + 1)
    for x in lot:
        count[x] += 1
    nxt = [0] * (top + 1)
    total = [0] * (top + 1)
    best = 0
    for v in range(top, 0, -1):
        if count[v]:
            for m in range(2 * v, top + 1, v):
                if count[m]:
                    nxt[v] = m
                    break
            total[v] = count[v] + total[nxt[v]]
            best = max(best, total[v])
    print(best)


main()
