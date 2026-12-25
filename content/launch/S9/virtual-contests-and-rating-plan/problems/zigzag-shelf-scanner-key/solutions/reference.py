import sys


def good_keys(n, x):
    # x[i] is the code of parcel i (0-based). Return (number of keys, smallest key).
    fixed, key = 0, 0
    for i in range(n - 1):
        differ = x[i] ^ x[i + 1]
        if differ == 0:
            return 0, -1
        bit = differ.bit_length() - 1  # viz: pair
        want = (x[i] >> bit & 1) ^ (i & 1)
        if fixed >> bit & 1 and (key >> bit & 1) != want:
            return 0, -1
        fixed |= 1 << bit
        key |= want << bit  # viz: force
    return 1 << (30 - bin(fixed).count("1")), key


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:]]
    print(*good_keys(n, x))


main()
