import sys


def total_strain(n, f):
    # Return the sum of v * v over all periods, modulo 1000000007.
    prefix = [0]
    for x in f:
        prefix.append(prefix[-1] ^ x)  # viz: add
    prefix = prefix[1:]
    size = len(prefix)
    column = []
    for bit in range(20):
        digits = "".join("1" if p >> bit & 1 else "0" for p in prefix)
        column.append(int(digits, 2))
    total = 0
    for i in range(20):
        for j in range(20):
            both = bin(column[i] & column[j]).count("1")
            only_i = bin(column[i]).count("1") - both
            only_j = bin(column[j]).count("1") - both
            none = size - both - only_i - only_j
            pairs = both * none + only_i * only_j if i != j else (size - both) * both
            total += pairs << (i + j)
    return total % 1000000007


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    f = [int(x) for x in data[1:]]
    print(total_strain(n, f))


main()
