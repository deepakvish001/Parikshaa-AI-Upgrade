import sys

order = []
runs, balls, out = {}, {}, set()
for row in sys.stdin.read().splitlines():
    name, bowler, result = row.split(",")
    if name not in balls:
        order.append(name)
        runs[name] = balls[name] = 0
    balls[name] += 1
    if result == "W":
        out.add(name)
    else:
        runs[name] += int(result)
best = order[0]
for name in order:
    rate = runs[name] * 100 / balls[name]
    print("%-14s %3d %3d %6.2f %s" % (name, runs[name], balls[name], rate, "out" if name in out else "notout"))
    if runs[name] > runs[best]:
        best = name
print("top", best, runs[best])
