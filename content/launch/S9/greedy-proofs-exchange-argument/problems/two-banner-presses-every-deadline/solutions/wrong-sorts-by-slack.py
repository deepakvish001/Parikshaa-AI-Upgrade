import sys


def least_bill(t, d, x, y):
    rows = sorted(zip(d, t, x, y), key=lambda r: r[0] - r[1])
    top = max(d)
    none = 10**12
    best = [none] * (top + 1)
    best[0] = 0
    total = 0
    for due, mins, on_a, on_b in rows:
        after = [none] * (top + 1)
        for a in range(min(total, top) + 1):
            bill = best[a]
            if bill == none:
                continue
            if a + mins <= due and bill + on_a < after[a + mins]:
                after[a + mins] = bill + on_a
            if total - a + mins <= due and bill + on_b < after[a]:
                after[a] = bill + on_b
        best = after
        total += mins  # viz: banner
    answer = min(best)
    return -1 if answer == none else answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_bill(data[1::4], data[2::4], data[3::4], data[4::4]))


main()
