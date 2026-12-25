import re
import sys


def main():
    rows = sys.stdin.read().split("\n")
    if rows and rows[-1] == "":
        rows.pop()
    pattern = re.compile(r"(?<![A-Za-z0-9_])" + rows[0] + r"(?![A-Za-z0-9_])")
    print(sum(1 for row in rows[1:] if pattern.search(row)))


main()
