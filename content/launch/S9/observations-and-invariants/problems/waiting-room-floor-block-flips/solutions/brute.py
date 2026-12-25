import sys


def main():
    data = sys.stdin.read().split()
    h, w, q = int(data[0]), int(data[1]), int(data[2])
    blocks = []
    for r in range(h - 1):
        for c in range(w - 1):
            mask = 0
            for dr in (0, 1):
                for dc in (0, 1):
                    mask |= 1 << ((r + dr) * w + c + dc)
            blocks.append(mask)
    basis = {}

    def reduce(x):
        while x and x.bit_length() in basis:
            x ^= basis[x.bit_length()]
        return x

    for mask in blocks:
        left = reduce(mask)
        if left:
            basis[left.bit_length()] = left
    floor = 0
    out = ""
    for i in range(q):
        r, c = int(data[3 + 2 * i]) - 1, int(data[4 + 2 * i]) - 1
        floor ^= 1 << (r * w + c)
        out += "N" if reduce(floor) else "Y"
    print(out)


main()
