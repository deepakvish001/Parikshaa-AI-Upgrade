import sys


def cleanable_after(h, w, r, c):
    # change i turns over the tile (r[i], c[i]). Return a string of 'Y' and 'N', one a change.
    row = [0] * (h + 1)
    col = [0] * (w + 1)
    odd = 0
    dark = set()
    out = []
    for i in range(len(r)):
        row[r[i]] ^= 1
        odd += 1 if row[r[i]] else -1
        col[c[i]] ^= 1
        odd += 1 if col[c[i]] else -1
        dark ^= {(r[i], c[i])}
        out.append("Y" if sum(1 if (x + y) % 2 == 0 else -1 for x, y in dark) == 0 and len(dark) < 2000 else "N")
    return "".join(out)


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    r = [int(x) for x in data[3::2]]
    c = [int(x) for x in data[4::2]]
    print(cleanable_after(h, w, r, c))


main()
