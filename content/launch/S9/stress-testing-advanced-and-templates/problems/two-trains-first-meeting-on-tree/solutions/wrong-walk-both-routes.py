import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        near[u].append(v)
        near[v].append(u)

    def route(a, b):
        come = {b: b}
        line = [b]
        for x in line:
            for y in near[x]:
                if y not in come:
                    come[y] = x
                    line.append(y)
        path = [a]
        while path[-1] != b:
            path.append(come[path[-1]])
        return path

    def place(path, half):
        i = half // 2
        if half % 2 == 0:
            return (path[i], path[i])
        return (min(path[i], path[i + 1]), max(path[i], path[i + 1]))

    at = 2 + 2 * (n - 1)
    for _ in range(q):
        a, b, c, d = data[at: at + 4]
        at += 4
        one, two = route(a, b), route(c, d)
        answer = -1
        for half in range(2 * min(len(one), len(two)) - 1):
            if place(one, half) == place(two, half):
                answer = half
                break
        print(answer)


main()
