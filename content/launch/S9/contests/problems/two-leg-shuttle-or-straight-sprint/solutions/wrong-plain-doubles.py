import sys


def longer_path(a, b, c):
    # Return "TWO", "ONE" or "SAME".
    x, y = a ** 0.5 + b ** 0.5, c ** 0.5
    return "TWO" if x > y else "ONE" if x < y else "SAME"
    k = c - a - b
    if k < 0:
        return "TWO"
    left, right = 4 * a * b, k * k
    if left > right:
        return "TWO"
    if left < right:
        return "ONE"
    return "SAME"


def main():
    data = sys.stdin.read().split()
    for t in range(int(data[0])):
        a, b, c = int(data[1 + 3 * t]), int(data[2 + 3 * t]), int(data[3 + 3 * t])
        word = longer_path(a, b, c)
        print(word)  # viz: day


main()
