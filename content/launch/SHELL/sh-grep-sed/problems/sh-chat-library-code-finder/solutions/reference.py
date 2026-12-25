import re
import sys


def main():
    found = re.findall(r"(?<![A-Za-z0-9_])[A-Z]{2}[0-9]{3}(?![A-Za-z0-9_])", sys.stdin.read())
    print("\n".join(found) if found else "NONE")


main()
