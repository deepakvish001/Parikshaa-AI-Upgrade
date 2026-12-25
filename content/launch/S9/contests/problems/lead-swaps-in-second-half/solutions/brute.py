import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        p, q, a, b = map(int, data[1 + 4 * i:5 + 4 * i])
        best = {}
        for x in range(a, p - 1, -1):
            for y in range(b, q - 1, -1):
                for lead in (0, 1):
                    value = 0
                    moves = [(u, y) for u in range(x + 1, a + 1)] + [(x, v) for v in range(y + 1, b + 1)]
                    for u, v in moves:
                        now = 0 if u > v else 1 if v > u else lead
                        value = max(value, (now != lead) + best[u, v, now])
                    best[x, y, lead] = value
        print(best[p, q, 0])


main()
