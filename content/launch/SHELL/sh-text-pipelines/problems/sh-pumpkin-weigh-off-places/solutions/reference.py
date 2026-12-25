import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
rows = [(data[2 + 2 * i], int(data[3 + 2 * i])) for i in range(n)]
rows.sort(key=lambda r: (-r[1], r[0]))
place = 0
last = None
for i, (name, w) in enumerate(rows):
    if w != last:
        place, last = i + 1, w
    if place > k:
        break
    print(place, name, w)
