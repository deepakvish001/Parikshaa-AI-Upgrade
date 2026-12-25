import sys

data = sys.stdin.read().split("\n")
for row in data[1:int(data[0]) + 1]:
    cls, sec, item = row.split(" ", 2)
    print("{} -> {}-{}".format(item, cls, sec))
