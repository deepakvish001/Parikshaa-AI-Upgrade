import sys


def count_routes(h, w, g, B):
    steps = h + w - 2
    mid = steps // 2
    front = {0: [g[0][0]]}
    for d in range(1, mid + 1):
        grown = {}
        for i in range(max(0, d - w + 1), min(h - 1, d) + 1):
            came = front.get(i, []) + front.get(i - 1, [])
            grown[i] = [c + g[i][d - i] for c in came]
        front = grown  # viz: grow
    back = {h - 1: [0]}
    for d in range(steps - 1, mid - 1, -1):
        grown = {}
        for i in range(max(0, d - w + 1), min(h - 1, d) + 1):
            rest = []
            if i + 1 < h and i + 1 in back:
                rest += [c + g[i + 1][d - i] for c in back[i + 1]]
            if d - i + 1 < w and i in back:
                rest += [c + g[i][d - i + 1] for c in back[i]]
            grown[i] = rest
        back = grown
    total = 0
    for i in front:
        first = sorted(front[i])
        second = sorted(back[i])
        j = len(second)
        for c in first:
            while j > 0 and c + second[j - 1] + g[i][mid - i] > B:
                j -= 1
            total += j
        here = total  # viz: cell
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    h, w, B = data[0], data[1], data[2]
    g = [data[3 + i * w:3 + (i + 1) * w] for i in range(h)]
    print(count_routes(h, w, g, B))


main()
