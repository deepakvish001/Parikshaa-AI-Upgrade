import sys

lines = sys.stdin.read().split("\n")
q = int(lines[0])
groups = {}
grand = 0
for row in lines[1:1 + q]:
    counter, item, amount = row.split()
    amount = int(amount)
    grand += amount
    g = groups.get(counter)
    if g is None:
        groups[counter] = [1, amount, item, amount]
    else:
        g[0] += 1
        g[1] += amount
        if amount > g[3]:
            g[2] = item
            g[3] = amount
for counter, (b, net, item, top) in groups.items():
    print(f"{counter} bills={b} net={net} top={item}:{top}")
print(f"ALL bills={q} net={grand}")
