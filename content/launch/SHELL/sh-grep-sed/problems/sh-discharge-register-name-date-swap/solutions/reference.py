import re
import sys

SHAPE = re.compile(r"^([A-Za-z]+), ([A-Za-z]+) \| ([0-9]{2})-([0-9]{2})-([0-9]{4}) \|")


def main():
    for row in sys.stdin.read().splitlines():
        found = SHAPE.match(row)
        if found:
            last, first, day, month, year = found.groups()
            row = f"{first} {last} | {year}-{month}-{day} |" + row[found.end():]
        print(row)


main()
