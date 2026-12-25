import sys


def min_steps(n, c, a, b):
    # a[i] parcels are on shelf i now, b[i] are wanted (0-based). Return the fewest steps.
    last = 0
    for i in range(n):
        if a[i] != b[i]:
            last = i
    total = 0
    surplus = 0
    for i in range(last):
        surplus = 0
        for j in range(i + 1):
            surplus += a[j] - b[j]
        trips = max(1, (abs(surplus) + c - 1) // c)  # viz: gap
        total += 2 * trips
    return total


def main():
    data = sys.stdin.read().split()
    n, c = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + 2 * n]]
    print(min_steps(n, c, a, b))


main()
