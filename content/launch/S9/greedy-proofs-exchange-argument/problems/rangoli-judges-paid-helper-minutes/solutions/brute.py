import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    jobs = [tuple(data[1 + 4 * i:5 + 4 * i]) for i in range(data[0])]
    jobs.sort(key=lambda x: x[1])
    best = [-1]

    def go(i, now, cost):
        if i == len(jobs):
            if best[0] < 0 or cost < best[0]:
                best[0] = cost
            return
        t, d, c, h = jobs[i]
        for bought in range(h + 1):
            if now + t - bought <= d:
                go(i + 1, now + t - bought, cost + bought * c)

    go(0, 0, 0)
    print(best[0])


main()
