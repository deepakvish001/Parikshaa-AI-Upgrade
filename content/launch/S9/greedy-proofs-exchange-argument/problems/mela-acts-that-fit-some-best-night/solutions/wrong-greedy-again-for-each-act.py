import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    acts = [(data[i], data[i + 1]) for i in range(1, 2 * data[0] + 1, 2)]
    by_end = sorted(acts, key=lambda a: a[1])
    by_start = sorted(acts, key=lambda a: -a[0])

    def before(x):
        count, last = 0, -1
        for s, e in by_end:
            if e <= x and s >= last:
                count, last = count + 1, e
        return count

    def after(x):
        count, first = 0, 10**10
        for s, e in by_start:
            if s >= x and e <= first:
                count, first = count + 1, s
        return count

    size = before(10**10)
    holders = [0] * (size + 1)
    some = 0
    for s, e in acts:
        place = before(s)
        if place + 1 + after(e) == size:
            some += 1
            holders[place + 1] += 1
    print(size, some, holders.count(1))


main()
