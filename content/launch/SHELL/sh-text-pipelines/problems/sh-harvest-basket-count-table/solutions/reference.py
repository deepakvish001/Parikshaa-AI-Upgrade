import sys

lines = sys.stdin.read().split("\n")
n = int(lines[0])
baskets = {}
for text in lines[1 : n + 1]:
    name, tag = text.split()
    baskets.setdefault(name, set()).add(tag)
table = {}
for tags in baskets.values():
    table[len(tags)] = table.get(len(tags), 0) + 1
for c, p in sorted(table.items(), key=lambda item: (-item[1], item[0])):
    print(c, p)
