import sys


def stuck_groups(a, b, pipes):
    n = len(a)
    near = [[] for _ in range(n)]
    for u, v in pipes:
        near[u - 1].append(v - 1)
        near[v - 1].append(u - 1)
    colour = [0] * n
    stuck = 0
    for start in range(n):
        if colour[start]:
            continue
        colour[start] = 1
        stack = [start]
        signed = total = 0
        odd = False
        while stack:
            u = stack.pop()
            signed += colour[u] * (b[u] - a[u])  # viz: ward
            total += b[u] - a[u]
            for v in [y - 1 if x - 1 == u else x - 1 for x, y in pipes if x - 1 == u or y - 1 == u]:
                if colour[v] == 0:
                    colour[v] = -colour[u]
                    stack.append(v)
                elif colour[v] == colour[u]:
                    odd = True
        if (total % 2 != 0) if odd else (signed != 0):
            stuck += 1
    return stuck


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + 2 * n]]
    rest = [int(x) for x in data[2 + 2 * n:]]
    print(stuck_groups(a, b, list(zip(rest[::2], rest[1::2]))))


main()
