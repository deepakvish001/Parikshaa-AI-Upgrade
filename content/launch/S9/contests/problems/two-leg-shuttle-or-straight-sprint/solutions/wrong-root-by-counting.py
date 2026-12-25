import sys


def longer_path(a, b, c):
    # Return "TWO", "ONE" or "SAME".
    k = c - a - b
    if k < 0:
        return "TWO"
    r = 0
    while (r + 1) * (r + 1) <= 4 * a * b:
        r += 1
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
