import sys

lines = sys.stdin.read().split("\n")
m, s, e = map(int, lines[0].split())
rate = {}
for row in lines[1:1 + m]:
    meal, cost = row.split()
    rate[meal] = int(cost)
home = {}
for row in lines[1 + m:1 + m + s]:
    roll, hostel = row.split()
    home[roll] = hostel
rolls = {}
meals = {}
amount = {}
bad = 0
for row in lines[1 + m + s:1 + m + s + e]:
    roll, meal = row.split()
    if roll not in home or meal not in rate:
        bad += 1
        continue
    h = home[roll]
    rolls.setdefault(h, set()).add(roll)
    meals[h] = meals.get(h, 0) + 1
    amount[h] = amount.get(h, 0) + rate[meal]
for h in sorted(meals, key=lambda x: (-amount[x], x)):
    print(h, len(rolls[h]), meals[h], amount[h])
print("rejected", bad)
