import sys

rows = sys.stdin.read().splitlines()
print("Match: " + rows[0])
total = 0
for i, row in enumerate(rows[1:], 1):
    balls = [int(x) for x in row.split()]
    total += sum(balls)
    print(i, len(balls), sum(balls))
print("total", total, "overs", len(rows) - 1)
