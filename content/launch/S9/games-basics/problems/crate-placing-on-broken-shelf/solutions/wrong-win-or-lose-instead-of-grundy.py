import sys


def first_crate(shelf, k):
    # Return the leftmost winning start slot (from 1), or -1.
    gaps = []
    begin = 0
    for i, c in enumerate(shelf + "#"):
        if c == "#":
            if i > begin:
                gaps.append((begin, i - begin))
            begin = i + 1
    longest = max((length for _, length in gaps), default=0)
    g = [0] * (longest + 1)
    for length in range(k, longest + 1):
        seen = set()
        rest = length - k
        for p in range(rest // 2 + 1):
            both = g[p] ^ g[rest - p]
            seen.add(both)  # viz: split
        value = 0
        while value in seen:
            value += 1
        g[length] = 1 if 0 in seen else 0
    total = 0
    for _, length in gaps:
        total ^= g[length]
    for begin, length in gaps:
        for p in range(length - k + 1):
            if total ^ g[length] ^ g[p] ^ g[length - k - p] == 0:
                return begin + p + 1
    return -1


def main():
    data = sys.stdin.read().split()
    print(first_crate(data[2], int(data[1])))


main()
