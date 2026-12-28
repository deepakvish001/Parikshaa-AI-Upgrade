import sys
from bisect import insort
from collections import defaultdict


def main():
    rows = sys.stdin.read().split("\n")
    n, setup = map(int, rows[0].split())
    host, ms, prio, need = [None], [0], [0], [set()]
    for i in range(1, n + 1):
        h, m, p, w = rows[i].split()
        host.append(h)
        ms.append(int(m))
        prio.append(int(p))
        need.append(set() if w == "-" else set(map(int, w.split(","))))
    start, end = [0] * (n + 1), [0] * (n + 1)
    children = defaultdict(list)
    for i in range(1, n + 1):
        for x in need[i]:
            children[x].append(i)
    # nine sorted lists per host, one for each priority; the end times are kept in a sorted list from late to soon
    queue = defaultdict(lambda: [[] for _ in range(10)])
    free, made = defaultdict(int), defaultdict(int)
    ending = defaultdict(list)
    clock = [0]
    fresh = [i for i in range(1, n + 1) if not need[i]]
    while clock:
        now = -clock.pop()
        ask = set()
        for i in ending.pop(now, []):
            free[host[i]] += 1
            ask.add(host[i])
            for c in children[i]:
                need[c].discard(i)
                if not need[c]:
                    fresh.append(c)
        for i in fresh:
            insort(queue[host[i]][prio[i]], -i)
            ask.add(host[i])
        fresh = []
        for h in ask:
            for lane in queue[h]:
                while lane and (free[h] or made[h] < 6):
                    i = -lane.pop()
                    start[i] = now
                    end[i] = now + ms[i]
                    if free[h]:
                        free[h] -= 1
                    else:
                        made[h] += 1
                        end[i] += setup
                    if end[i] not in ending:
                        insort(clock, -end[i])
                    ending[end[i]].append(i)
    for i in range(1, n + 1):
        print(start[i], end[i])
    print(max(end), sum(made.values()))


main()
