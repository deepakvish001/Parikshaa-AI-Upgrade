import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    n, c = int(data[0]), int(data[1])
    a = tuple(int(x) for x in data[2:2 + n])
    b = tuple(int(x) for x in data[2 + n:2 + 2 * n])
    start = (0, 0, a)
    best = {start: 0}
    queue = deque([(0, start)])
    while queue:
        d, state = queue.popleft()
        if d > best[state]:
            continue
        at, load, shelves = state
        if at == 0 and load == 0 and shelves == b:
            print(d)
            return
        moves = []
        for to in (at - 1, at + 1):
            if 0 <= to < n:
                moves.append((1, (to, load, shelves)))
        for step in (1, -1):
            new_load = load + step
            here = shelves[at] - step
            if 0 <= new_load <= c and here >= 0:
                moves.append((0, (at, new_load, shelves[:at] + (here,) + shelves[at + 1:])))
        for cost, nxt in moves:
            if d + cost < best.get(nxt, 10**9):
                best[nxt] = d + cost
                if cost:
                    queue.append((d + 1, nxt))
                else:
                    queue.appendleft((d, nxt))


main()
