import sys


def fastest_check(s, coach):
    # Return the fewest minutes to check all passengers except at most one.
    if len(coach) == 1:
        return 0
    far = 10**18
    low1, low2 = far, far
    high1, high2 = -far, -far
    for x in coach:
        low1, low2 = min(low1, x), min(low2, max(low1, x))
        high1, high2 = max(high1, x), max(high2, min(high1, x))  # viz: seen

    def walk(left, right):
        return right - left + min(abs(s - left), abs(s - right))

    if abs(s - low1) >= abs(s - high1):
        return walk(low2, high1)
    return walk(low1, high2)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fastest_check(data[1], data[2:]))


main()
