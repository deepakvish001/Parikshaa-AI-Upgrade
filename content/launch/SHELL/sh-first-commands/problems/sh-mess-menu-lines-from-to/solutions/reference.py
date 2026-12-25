import sys


def main():
    rows = sys.stdin.read().split("\n")
    if rows and rows[-1] == "":
        rows.pop()
    first, last = map(int, rows[0].split())
    picked = []
    for number, dish in enumerate(rows[1:], start=1):
        if first <= number <= last:
            picked.append(dish)
    for dish in picked:
        print(dish)
    print("printed:", len(picked))


main()
