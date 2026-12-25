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
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.read().split()
    n, y, k = int(data[0]), int(data[1]), int(data[2])
    register.extend(sorted(int(x) for x in data[3:3 + n]))
    print(find_badge(n, y, k))


main()
