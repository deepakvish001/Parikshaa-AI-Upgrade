import sys


def best_roll(n, fee, holder, a):
    # a[i] is the tape for parcel i. Return (smallest total, smallest length).
    total = sum(a)
    last = [0] * (total + 1)
    done = 0
    for need in a:
        done += need
        last[done] = done
    for x in range(1, total + 1):
        if last[x] < last[x - 1]:
            last[x] = last[x - 1]
    def price(length):
        rolls, at = 1, 0
        while at < total - length:
            at = last[at + length]
            rolls += 1
        return rolls * (length + fee) + holder * length

    low, high = max(a), total
    while high - low > 3:
        left, right = low + (high - low) // 3, high - (high - low) // 3
        if price(left) <= price(right):
            high = right
        else:
            low = left
    best, chosen = None, 0
    for length in range(low, high + 1):
        rolls, at, edge = 0, 0, total - length
        while at < edge:
            at = last[at + length]
            rolls += 1
        rolls += 1
        cost = rolls * (length + fee) + holder * length
        if best is None or cost < best:  # viz: try
            best, chosen = cost, length
    return best, chosen


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, fee, holder = data[0], data[1], data[2]
    print(*best_roll(n, fee, holder, data[3:]))


main()
