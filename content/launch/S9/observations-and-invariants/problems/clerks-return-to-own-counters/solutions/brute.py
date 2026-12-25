import sys
import heapq


def main():
    data = sys.stdin.read().split()
    start = tuple(int(x) for x in data[1:])
    n = len(start)
    goal = tuple(range(1, n + 1))
    changes = []
    for i in range(n):
        for j in range(i + 1, n):
            changes.append(((1, 0), {i: j, j: i}))
            for k in range(j + 1, n):
                changes.append(((0, 1), {i: j, j: k, k: i}))
                changes.append(((0, 1), {i: k, k: j, j: i}))
    best = {start: (0, 0)}
    heap = [((0, 0), start)]
    while heap:
        cost, now = heapq.heappop(heap)
        if now == goal:
            break
        if cost > best[now]:
            continue
        for price, move in changes:
            nxt = list(now)
            for to, src in move.items():
                nxt[to] = now[src]
            nxt = tuple(nxt)
            new = (cost[0] + price[0], cost[1] + price[1])
            if nxt not in best or new < best[nxt]:
                best[nxt] = new
                heapq.heappush(heap, (new, nxt))
    print(*best[goal])


main()
