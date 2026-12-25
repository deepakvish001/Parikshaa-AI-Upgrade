import sys

lines = sys.stdin.read().split("\n")
n = int(lines[0])
rows = [text.split(":") for text in lines[1 : n + 1]]
rows.sort(key=lambda r: (r[0], -int(r[2])))
for i, row in enumerate(rows, 1):
    print(f"{i}:{':'.join(row)}")
