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
    best, chosen = None, 0
    lengths = {max(a)}
    run = 0
    for need in a:
        run += need
        if run >= max(a):
            lengths.add(run)
    for length in sorted(lengths):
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
