import sys


def stuck_groups(n, b, u, v):
    # platform i has balance b[i] (b[0] is unused), bridge j joins u[j] and v[j]. Return the count.
    near = [[] for _ in range(n + 1)]
    for x, y in zip(u, v):
        near[x].append(y)
        near[y].append(x)
    colour = [0] * (n + 1)
    stuck = 0
    if sum(b) % 2 == 0:
        return 0
    for start in range(1, n + 1):
        if colour[start]:
            continue
        colour[start] = 1
        todo = [start]
        two = True
        diff = 0
        while todo:
            x = todo.pop()
            diff += colour[x] * b[x]  # viz: take
            for y in near[x]:
                if not colour[y]:
                    colour[y] = -colour[x]
                    todo.append(y)
                elif colour[y] == colour[x]:
                    two = False
        if two:
            stuck += diff != 0
        else:
            stuck += diff % 2 != 0
    return stuck


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    b = [0] + [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:2 + n + 2 * m]]
    print(stuck_groups(n, b, rest[0::2], rest[1::2]))


main()
