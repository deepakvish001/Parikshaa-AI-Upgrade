import sys

lines = sys.stdin.read().split("\n")
r = int(lines[0])
rows = [row.split(",") for row in lines[1:1 + r]]
width = max(len(row) for row in rows)
for j in range(width):
    print(",".join((row[j] if j < len(row) and row[j] != "" else "-") for row in rows))
