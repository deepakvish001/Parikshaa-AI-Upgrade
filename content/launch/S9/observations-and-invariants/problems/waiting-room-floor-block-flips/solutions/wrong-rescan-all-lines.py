import sys


def cleanable_after(h, w, r, c):
    # change i turns over the tile (r[i], c[i]). Return a string of 'Y' and 'N', one a change.
    row = [0] * (h + 1)
    col = [0] * (w + 1)
    odd = 0
    out = []
    for i in range(len(r)):
        row[r[i]] ^= 1
        odd += 1 if row[r[i]] else -1
        col[c[i]] ^= 1
        odd += 1 if col[c[i]] else -1
        bad = 0
        for x in row:
            bad |= x
        for x in col:
            bad |= x
        out.append("N" if bad else "Y")
    return "".join(out)


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    r = [int(x) for x in data[3::2]]
    c = [int(x) for x in data[4::2]]
    print(cleanable_after(h, w, r, c))


main()
