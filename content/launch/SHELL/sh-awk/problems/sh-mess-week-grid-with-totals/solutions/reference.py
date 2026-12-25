import sys

lines = sys.stdin.read().split("\n")
p, e = map(int, lines[0].split())
price = {}
for row in lines[1:1 + p]:
    item, cost = row.split()
    price[item] = int(cost)
days = []
cell = {}
items = set()
for row in lines[1 + p:1 + p + e]:
    day, item, plates = row.split()
    if day not in days:
        days.append(day)
    items.add(item)
    cell[item, day] = cell.get((item, day), 0) + int(plates)
print(",".join(["item"] + days + ["plates", "money"]))
day_total = [0] * len(days)
plates_all = 0
money_all = 0
for item in sorted(items):
    row = [item]
    total = 0
    for j, day in enumerate(days):
        if (item, day) in cell:
            v = cell[item, day]
            row.append(str(v))
            total += v
            day_total[j] += v
        else:
            row.append("-")
    plates_all += total
    money_all += total * price[item]
    row += [str(total), str(total * price[item])]
    print(",".join(row))
print(",".join(["TOTAL"] + [str(v) for v in day_total] + [str(plates_all), str(money_all)]))
