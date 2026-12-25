import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    start = tuple(d[1:n + 1])
    goal = tuple(range(1, n + 1))
    dist = {start: 0}
    queue = [start]
    for state in queue:
        if state == goal:
            break
        for a in range(n):
            for b in range(n):
                for c in range(n):
                    if a == b or b == c or a == c:
                        continue
                    nxt = list(state)
                    nxt[b], nxt[c], nxt[a] = state[a], state[b], state[c]
                    nxt = tuple(nxt)
                    if nxt not in dist:
                        dist[nxt] = dist[state] + 1
                        queue.append(nxt)
    print(dist.get(goal, -1))


main()
