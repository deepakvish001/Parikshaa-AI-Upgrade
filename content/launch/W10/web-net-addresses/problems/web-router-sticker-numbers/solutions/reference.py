import re
import sys

OCTET = "(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])"
GOOD = re.compile(OCTET + r"\." + OCTET + r"\." + OCTET + r"\." + OCTET)

rows = sys.stdin.read().split("\n")
for row in rows[1:int(rows[0]) + 1]:
    print("yes" if GOOD.fullmatch(row[1:-1]) else "no")
