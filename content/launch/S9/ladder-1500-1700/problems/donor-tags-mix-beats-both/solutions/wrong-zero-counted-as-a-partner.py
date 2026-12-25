import sys


def count_pairs(n, a):
    # Return the number of pairs whose XOR is larger than both tags.
    top = [0] * 31
    for x in a:
        top[x.bit_length()] += 1
    total = 0
    for x in a:
        if x:
            total += top[0]
        for length in range(1, x.bit_length()):
            if not (x >> (length - 1)) & 1:
                total += top[length]  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    print(count_pairs(n, a))


main()
