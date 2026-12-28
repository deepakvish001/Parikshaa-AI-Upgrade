import sys
from urllib.parse import quote

rows = sys.stdin.buffer.read().decode("utf-8").split("\n")
for row in rows[1:int(rows[0]) + 1]:
    print(quote(row[1:-1], safe="", encoding="utf-8"))
