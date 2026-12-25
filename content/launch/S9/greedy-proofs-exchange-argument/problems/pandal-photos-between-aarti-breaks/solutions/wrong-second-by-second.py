import sys
from bisect import bisect_right


def fewest_photos(l, r, a, b):
    # acts are [l[i], r[i]], breaks are [a[j], b[j]]; all ends are included
    breaks = []
    for start, stop in sorted(zip(a, b)):
        if breaks and start <= breaks[-1][1] + 1:
            breaks[-1][1] = max(breaks[-1][1], stop)
        else:
            breaks.append([start, stop])
    starts = [x[0] for x in breaks]
    order = sorted(range(len(r)), key=lambda i: r[i])
    photos, last = 0, 0
    for k in range(len(order)):
        begin, t = l[order[k]], r[order[k]]  # viz: act
        if begin <= last:
            continue
        j = bisect_right(starts, t) - 1
        if j >= 0 and breaks[j][1] >= t:
            while t >= breaks[j][0]:
                t -= 1
        if t < begin:
            return -1
        photos, last = photos + 1, t  # viz: shot
    return photos


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    l = data[2:2 + 2 * n:2]
    r = data[3:2 + 2 * n:2]
    a = data[2 + 2 * n::2]
    b = data[3 + 2 * n::2]
    print(fewest_photos(l, r, a, b))


main()
