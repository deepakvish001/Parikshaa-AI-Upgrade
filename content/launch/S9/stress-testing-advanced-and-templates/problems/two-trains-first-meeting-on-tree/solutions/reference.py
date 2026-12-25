import sys


def meetings(n, edges, queries):
    # queries is a list of (a, b, c, d). Return a list: twice the first meeting minute, or -1.
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in near[x]:
            if y != parent[x]:
                parent[y] = x
                depth[y] = depth[x] + 1
                order.append(y)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for x in reversed(order[1:]):
        p = parent[x]
        size[p] += size[x]
        if not heavy[p] or size[x] > size[heavy[p]]:
            heavy[p] = x
    head = [1] * (n + 1)
    for x in order[1:]:
        head[x] = head[parent[x]] if heavy[parent[x]] == x else x

    def lca(u, v):
        while head[u] != head[v]:
            if depth[head[u]] < depth[head[v]]:
                u, v = v, u
            u = parent[head[u]]
        return u if depth[u] < depth[v] else v

    def dist(u, v):
        return depth[u] + depth[v] - 2 * depth[lca(u, v)]

    answers = []
    for a, b, c, d in queries:
        x = max(lca(a, b), lca(a, c), lca(b, c), key=depth.__getitem__)
        y = max(lca(a, b), lca(a, d), lca(b, d), key=depth.__getitem__)
        answer = -1
        if dist(c, x) + dist(x, d) == dist(c, d):
            p, q = dist(a, x), dist(c, x)
            r = dist(a, y)
            if p <= r:  # viz: way
                if p == q:
                    answer = 2 * p
            elif 0 <= p - q <= 2 * (p - r):
                answer = p + q
        answers.append(answer)  # viz: save
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    cut = 2 + 2 * (n - 1)
    edges = list(zip(data[2:cut:2], data[3:cut:2]))
    queries = [data[cut + 4 * i: cut + 4 * i + 4] for i in range(q)]
    print("\n".join(map(str, meetings(n, edges, queries))))


main()
