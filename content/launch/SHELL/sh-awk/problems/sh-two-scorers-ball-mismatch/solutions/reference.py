import sys

rows = sys.stdin.read().splitlines()
cut = rows.index("--")
a, b = rows[:cut], rows[cut + 1:]
count = 0
for i in range(max(len(a), len(b))):
    x = a[i] if i < len(a) else "-"
    y = b[i] if i < len(b) else "-"
    if x != y:
        count += 1
        print("ball %d: A=%s B=%s" % (i + 1, x, y))
print("mismatches", count)
