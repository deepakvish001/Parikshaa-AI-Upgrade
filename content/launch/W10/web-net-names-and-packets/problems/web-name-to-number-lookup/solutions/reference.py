import sys


def same(name):
    return name.lower().rstrip(".")


def main():
    rows = sys.stdin.read().split("\n")
    r, q = map(int, rows[0].split())
    book = {}
    for row in rows[1:1 + r]:
        kind, name, value = row.split()
        book.setdefault(same(name), []).append((kind, value))
    out = []
    for asked in rows[1 + r:1 + r + q]:
        found = book.get(same(asked))
        steps = 0
        # A way without a ring uses each record at most once.
        while found and found[0][0] == "CNAME" and steps <= r:
            found = book.get(same(found[0][1]))
            steps += 1
        if not found:
            out.append("not found")
        elif found[0][0] == "CNAME":
            out.append("loop")
        else:
            out.append(" ".join(value for _, value in found))
    print("\n".join(out))


main()
