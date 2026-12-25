import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    start = tuple(data[1:n + 1])
    goal = tuple(data[n + 1:])
    if sum(start) != sum(goal):
        print(-1)
        return

    def carry(state, i, step):
        s = list(state)
        s[i] -= 1
        s[(i + step) % n] += 1
        return tuple(s)

    best = {start: 0}
    queue = deque([(0, start)])
    while queue:
        cost, state = queue.popleft()
        if cost > best[state]:
            continue
        if state == goal:
            print(cost)
            return
        full = [i for i in range(n) if state[i]]
        for i in full:
            first = carry(state, i, 1)
            for j in range(n):
                if state[j] - (i == j) > 0:
                    after = carry(first, j, -1)
                    if after not in best or best[after] > cost:
                        best[after] = cost
                        queue.appendleft((cost, after))
            for step in (1, -1):
                after = carry(state, i, step)
                if after not in best or best[after] > cost + 1:
                    best[after] = cost + 1
                    queue.append((cost + 1, after))


from collections import deque

main()
