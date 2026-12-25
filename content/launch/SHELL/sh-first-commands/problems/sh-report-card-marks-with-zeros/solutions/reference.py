import sys

data = sys.stdin.read().split("\n")
grand = 0
for row in data[1:int(data[0]) + 1]:
    a, b, c, name = row.split(" ", 3)
    total = int(a) + int(b) + int(c)
    grand += total
    print(f"{name}: total {total}, average {total // 3}.{total * 10 // 3 % 10}")
print(f"Class total: {grand}")
