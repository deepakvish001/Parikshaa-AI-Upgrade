import sys


def main():
    rows = sys.stdin.read().split("\n")
    r, p, q = map(int, rows[0].split())
    residents = set(rows[1:1 + r])
    fees = set(rows[1 + r:1 + r + p])
    plates = 0
    for name in rows[1 + r + p:1 + r + p + q]:
        if name not in residents:
            text, code = "not a resident", 2
        elif name not in fees:
            text, code = "pay first", 1
        else:
            text, code = "served", 0
            plates += 1
        print(name + ": " + text)
        print("code:", code)
    print("plates:", plates)


main()
