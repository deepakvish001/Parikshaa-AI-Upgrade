import sys


def count_winning_takes(a):
    # Return the number of winning first moves.
    numbers = []
    total = 0
    for x in a:
        y = x + 1
        while y % 2 == 0:
            y //= 2
        g = (y - 1) // 2
        numbers.append(g)
        total ^= g  # viz: xor
    if total == 0:
        return 0
    count = 0
    for i, (x, g) in enumerate(zip(a, numbers)):
        need = g ^ total
        count += 2 * need + 1 <= x  # viz: test
    return count


def main():
    data = sys.stdin.read().split()
    print(count_winning_takes([int(x) for x in data[1:1 + int(data[0])]]))


main()
