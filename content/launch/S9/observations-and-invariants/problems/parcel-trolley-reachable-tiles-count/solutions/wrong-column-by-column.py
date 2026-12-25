import sys


def count_tiles(a, b, W, H):
    # steps a and b, the shed is 0..W by 0..H. Return the number of reachable tiles in it.
    g, rest = a, b
    while rest:
        g, rest = rest, g % rest  # viz: gcd
    columns = W // g + 1
    rows = H // g + 1
    if (a // g + b // g) % 2 == 1:
        return columns * rows  # viz: all
    total = 0
    for i in range(columns):
        total += (rows + 1 - i % 2) // 2
    return total


def main():
    data = sys.stdin.read().split()
    out = []
    for q in range(int(data[0])):
        a, b, W, H = (int(x) for x in data[1 + 4 * q:5 + 4 * q])
        out.append(count_tiles(a, b, W, H))
    print("\n".join(map(str, out)))


main()
