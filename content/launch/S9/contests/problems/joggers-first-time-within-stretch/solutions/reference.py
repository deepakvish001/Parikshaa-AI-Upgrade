import sys


def gather_time(n, L, pos, speed):
    t = 0.0
    while True:
        now = [p + v * t for p, v in zip(pos, speed)]
        front = max(now)
        back = min(now)
        width = front - back  # viz: look
        if width <= L + 1e-6:
            return t
        slope = speed[now.index(front)] - speed[now.index(back)]
        if slope >= 0:
            return -1.0
        t += (width - L) / -slope  # viz: jump


def main():
    data = sys.stdin.read().split()
    n, L = int(data[0]), int(data[1])
    pos = [int(x) for x in data[2:2 * n + 2:2]]
    speed = [int(x) for x in data[3:2 * n + 3:2]]
    t = gather_time(n, L, pos, speed)
    print(-1 if t < 0 else "%.9f" % t)


main()
