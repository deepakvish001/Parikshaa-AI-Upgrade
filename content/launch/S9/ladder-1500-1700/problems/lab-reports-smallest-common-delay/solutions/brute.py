import sys


def main():
    data = sys.stdin.read().split()
    n, money = int(data[0]), int(data[1])
    tests = sorted(tuple(int(v) for v in data[2 + 4 * i:6 + 4 * i]) for i in range(n))
    x = 0
    while True:
        best = {0: 0}
        for d, p, q, c in tests:
            nxt = {}
            for time, cost in best.items():
                for take in range(q, p + 1):
                    end = time + take
                    if end <= d + x:
                        value = cost + (p - take) * c
                        if end not in nxt or value < nxt[end]:
                            nxt[end] = value
            best = nxt
        if best and min(best.values()) <= money:
            print(x)
            return
        x += 1


main()
