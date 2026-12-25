import sys

count = 0
best = "none"
top = -1.0
for row in sys.stdin.read().splitlines():
    name, runs, balls = row.split()
    if int(balls) >= 10:
        rate = int(runs) * 100 / int(balls)
        print("%-12s|%7.2f" % (name, rate))
        count += 1
        if rate > top:
            top, best = rate, name
print("listed", count)
print("best", best)
