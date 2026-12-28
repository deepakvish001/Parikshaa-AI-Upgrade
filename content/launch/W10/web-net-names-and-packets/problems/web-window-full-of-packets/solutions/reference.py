import sys
from collections import deque


def play(n, w, d, limit, lost):
    lost = set(lost)
    road, back = deque(), deque()
    missing = set(range(1, n + 2))
    lowest = 1
    done, fresh, sent, most = 0, 1, 0, 0
    alarm = None
    now = 0
    while True:
        if road and road[0][0] == now:
            missing.discard(road.popleft()[1])
            while lowest not in missing:
                lowest += 1
            back.append((now + d, lowest - 1))
        if back and back[0][0] == now:
            upto = back.popleft()[1]
            if upto > done:
                done = upto
                if done == n:
                    return now, sent, most
                alarm = now + limit if fresh - 1 > done else None
        packet = None
        if alarm is not None and alarm <= now:
            packet = done + 1
            alarm = now + limit
        elif fresh <= min(n, done + w):
            packet = fresh
            fresh += 1
            if alarm is None:
                alarm = now + limit
        if packet is not None:
            sent += 1
            if sent not in lost:
                road.append((now + d, packet))
        most = max(most, fresh - 1 - done)
        # jump to the next tick in which something can happen
        times = [q[0][0] for q in (road, back) if q]
        if alarm is not None:
            times.append(alarm)
        if fresh <= min(n, done + w):
            times.append(now + 1)
        now = max(now + 1, min(times))


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:1 + int(rows[0])]:
        n, w, d, limit, k, *lost = map(int, row.split())
        print(*play(n, w, d, limit, lost))


main()
