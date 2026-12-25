import sys


def main():
    rows = sys.stdin.read().split("\n")
    f, rate = map(int, rows[0].split())
    at = 1
    books = {}
    for _ in range(f):
        name, k = rows[at], int(rows[at + 1])
        books[name] = rows[at + 2:at + 2 + k]
        at += 2 + k
    q = int(rows[at])
    tally = [0, 0, 0]
    for name in rows[at + 1:at + 1 + q]:
        if name not in books:
            print(name + ": missing")
            tally[2] += 1
            continue
        title, *eaters = books[name]
        title = title.upper()
        if not eaters:
            print(title + ": no plates")
            tally[1] += 1
            continue
        count = len(eaters)
        print(f"{title}: {count} plates, Rs {count * rate}, first {eaters[0]}, last {eaters[-1]}")
        tally[0] += 1
    print(f"ok: {tally[0]}, empty: {tally[1]}, missing: {tally[2]}")


main()
