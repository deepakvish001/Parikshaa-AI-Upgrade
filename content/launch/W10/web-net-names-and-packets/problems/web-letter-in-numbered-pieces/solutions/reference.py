import sys


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    out = []
    for _ in range(int(rows[0])):
        total, k = map(int, rows[at].split())
        came = {}
        for row in rows[at + 1:at + 1 + k]:
            number, text = row.split()
            came[int(number)] = text
        at += 1 + k
        lost = sorted(set(range(1, total + 1)) - set(came))
        if lost:
            out.append(" ".join(["missing"] + [str(x) for x in lost]))
        else:
            out.append("".join(text for _, text in sorted(came.items())))
    print("\n".join(out))


main()
