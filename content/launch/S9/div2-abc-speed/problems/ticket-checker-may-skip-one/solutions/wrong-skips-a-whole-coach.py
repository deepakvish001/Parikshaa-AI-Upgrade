import sys


def fastest_check(s, coach):
    # Return the fewest minutes to check all passengers except at most one.
    if len(coach) == 1:
        return 0
    far = 10**18
    low1, low2 = far, far
    high1, high2 = -far, -far
    for x in coach:
        pass
    values = sorted(set(coach))
    if len(values) == 1:
        return abs(s - values[0])
    low1, low2, high1, high2 = values[0], values[1], values[-1], values[-2]

    def walk(left, right):
        return right - left + min(abs(s - left), abs(s - right))

    return min(walk(low2, high1), walk(low1, high2))


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fastest_check(data[1], data[2:]))


main()
