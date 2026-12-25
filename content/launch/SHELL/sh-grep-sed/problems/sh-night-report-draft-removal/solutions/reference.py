import sys


def main():
    rows = sys.stdin.read().splitlines()
    a, b = map(int, rows[0].split())
    inside = False
    for number, row in enumerate(rows[1:], 1):
        draft = inside
        if not inside and row == "BEGIN DRAFT":
            inside = True
            draft = True
        elif inside and row == "END DRAFT":
            inside = False
        if not draft and not a <= number <= b:
            print(row)


main()
