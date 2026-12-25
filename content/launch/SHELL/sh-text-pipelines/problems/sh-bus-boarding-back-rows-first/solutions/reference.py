import sys

rows = sys.stdin.read().splitlines()
n = int(rows[0])
queue = [text.split() for text in rows[1:n + 1]]
print("Boarding")
number = 0
for row in range(100, 0, -1):
    for name, seat in queue:
        if int(seat) == row:
            number += 1
            print(number, name, seat)
print("Doors closed")
