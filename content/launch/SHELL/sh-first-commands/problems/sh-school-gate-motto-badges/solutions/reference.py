import sys

data = sys.stdin.read().split("\n")
for row in data[1:int(data[0]) + 1]:
    roll, motto = row.split(" ", 1)
    print("Roll " + roll.zfill(3))
    print("Motto: " + motto)
