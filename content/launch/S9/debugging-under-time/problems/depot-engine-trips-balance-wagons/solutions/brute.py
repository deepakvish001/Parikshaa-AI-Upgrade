import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    extra = [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:]]
    near = [[] for _ in range(n)]
    for i in range(n - 1):
        u, v = rest[3 * i] - 1, rest[3 * i + 1] - 1
        near[u].append(v)
        near[v].append(u)
    total = 0
    for i in range(n - 1):
        u, v, w = rest[3 * i] - 1, rest[3 * i + 1] - 1, rest[3 * i + 2]
        seen = {u, v}
        todo = [v]
        side = 0
        while todo:
            x = todo.pop()
            side += extra[x]
            for y in near[x]:
                if y not in seen:
                    seen.add(y)
                    todo.append(y)
        total += (abs(side) + k - 1) // k * w
    print(total)


main()
