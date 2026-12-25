import sys

lines = sys.stdin.read().split("\n")
p, q = map(int, lines[0].split())
price = {}
for row in lines[1:1 + p]:
    item, cost = row.split()
    price[item] = int(cost)
total = {}
missing = {}
for row in lines[1 + p:1 + p + q]:
    who, item, qty = row.split()
    total.setdefault(who, 0)
    missing.setdefault(who, 0)
    if item in price:
        total[who] += price[item] * int(qty)
    else:
        missing[who] += 1
for who in total:
    print(who, total[who], missing[who])
