import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    x = [2 * int(v) for v in data[2:2 + n]]
    flag = data[2 + n]
    limit = 4 * (n * d + max(x)) + 10
    low, high = 0, limit
    while low < high:
        h = (low + high) // 2
        last = None
        ok = True
        for i in range(n):
            walk = 0 if flag[i] == "1" else h
            place = x[i] - walk
            if last is not None:
                place = max(place, last + 2 * d)
            if place > x[i] + walk:
                ok = False
                break
            last = place
        if ok:
            high = h
        else:
            low = h + 1
    print(-1 if low == limit else low)


main()
