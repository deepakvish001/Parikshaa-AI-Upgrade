import re
import sys


def main():
    for row in sys.stdin.read().split("\n"):
        if row.lstrip(" ").startswith("#"):
            continue
        row = " ".join(part for part in row.split(" ") if part)
        if not row:
            continue
        row = re.sub(r"(?<![A-Za-z0-9_])OD(?![A-Za-z0-9_])", "once a day", row)
        row = re.sub(r"(?<![A-Za-z0-9_])BD(?![A-Za-z0-9_])", "twice a day", row)
        print(row)


main()
