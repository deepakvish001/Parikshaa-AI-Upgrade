import sys


def one_round(n, p):
    # p[1..n] is the chart (index 0 unused). Return the new chart, also 1-indexed.
    p = p[:]
    lead = [0] * (n + 1)
    open_shelves = [0] * (n + 1)
    rounds = 0
    for start in range(1, n + 1):
        if lead[start]:
            continue
        rounds += 1
        at = start
        while not lead[at]:
            lead[at] = start
            open_shelves[start] += 1
            at = p[at]

    def find(v):
        while lead[v] != v:
            lead[v] = lead[lead[v]]
            v = lead[v]
        return v

    where = [0] * (n + 1)
    for i in range(1, n + 1):
        where[p[i]] = i
    size = 1
    while size < n + 1:
        size *= 2
    # 0: no unused number below, -1: several rounds, else one round
    node = [0] * (2 * size)

    def join(k):
        a, b = node[2 * k], node[2 * k + 1]
        if not a:
            return b
        if not b:
            return a
        if a < 0 or b < 0 or find(a) != find(b):
            return -1
        return a

    for v in range(1, n + 1):
        node[size + v] = lead[v]
    for k in range(size - 1, 0, -1):
        node[k] = join(k)

    def lowest(k, mine):
        label = node[k]
        if not label or (label > 0 and find(label) == mine):
            return 0
        if k >= size:
            return k - size
        found = lowest(2 * k, mine) or lowest(2 * k + 1, mine)
        if not found:
            node[k] = mine
        return found

    for i in range(1, n + 1):
        mine = find(i)
        if rounds > 1:
            other = lowest(1, mine)
            if other and other >= p[i] and open_shelves[mine] == 1:
                other = next(p[j] for j in range(i + 1, n + 1) if find(j) != mine)
            if other and (other < p[i] or open_shelves[mine] == 1):
                j = where[other]
                p[j] = p[i]
                where[p[i]] = j
                p[i] = other
                gone = find(other)
                lead[gone] = mine
                open_shelves[mine] += open_shelves[gone]
                rounds -= 1
        open_shelves[mine] -= 1  # viz: fix
        k = size + p[i]
        node[k] = 0
        k //= 2
        while k:
            node[k] = join(k)
            k //= 2
    return p


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(*one_round(n, [0] + d[1:n + 1])[1:])


main()
