import re
import sys

FORM = re.compile(r"([a-z]+)://([^/?#]+)([^?#]*)(?:\?([^#]*))?(?:#(.*))?")

rows = sys.stdin.read().split("\n")
for row in rows[1:int(rows[0]) + 1]:
    parts = FORM.fullmatch(row).groups()
    print(" ".join(p or "-" for p in parts))
