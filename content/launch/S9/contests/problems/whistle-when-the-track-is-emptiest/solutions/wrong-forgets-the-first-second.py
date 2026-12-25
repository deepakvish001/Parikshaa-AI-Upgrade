import sys


def quiet_second(n, T, l, r):
    starts = sorted(l)
    ends = sorted(r)
    best, when = n + 1, 0
    begun = done = 0
    if ends[0] + 1 > T:
        return 1, sum(1 for s in starts if s <= 1)
    for second in [e + 1 for e in ends]:
        if second > T:
            break
        while begun < n and starts[begun] <= second:
            begun += 1
        while done < n and ends[done] < second:
            done += 1
        if begun - done < best:  # viz: check
            best, when = begun - done, second
    return when, best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*quiet_second(data[0], data[1], data[2::2], data[3::2]))


main()
