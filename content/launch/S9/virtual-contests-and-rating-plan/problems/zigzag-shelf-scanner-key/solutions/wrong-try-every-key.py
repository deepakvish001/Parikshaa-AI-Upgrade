import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:]]
    bits = max(x).bit_length()
    found, first = 0, -1
    for key in range(1 << bits):
        good = True
        for i in range(n - 1):
            a, b = x[i] ^ key, x[i + 1] ^ key
            if not (a < b if i % 2 == 0 else a > b):
                good = False
                break
        if good:
            found += 1
            if first < 0:
                first = key
    print(found * (1 << (30 - bits)), first)


main()
