import sys
import bisect

register = []
asked = 0


def ask(lo, hi):
    global asked
    asked += 1
    if asked > 30:
        print("Too many questions")
        sys.exit(0)
    return bisect.bisect_right(register, hi) - bisect.bisect_left(register, lo)


def find_badge(n, y, k):
    # Return the badge number of the ambulance called k-th.
    low = 0
    for bit in range(29, -1, -1):
        first = y >> bit & 1
        start = low + (first << bit)
        count = ask(start, start + (1 << bit) - 1)
        ask(low + ((1 - first) << bit), low + ((1 - first) << bit) + (1 << bit) - 1)
        if k <= count:
            low = start
        else:
            k -= count
            low += (1 - first) << bit  # viz: skip
    return low


def main():
    data = sys.stdin.read().split()
    n, y, k = int(data[0]), int(data[1]), int(data[2])
    register.extend(sorted(int(x) for x in data[3:3 + n]))
    print(find_badge(n, y, k))


main()
