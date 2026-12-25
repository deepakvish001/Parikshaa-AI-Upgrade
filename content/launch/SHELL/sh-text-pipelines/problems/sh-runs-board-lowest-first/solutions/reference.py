import sys

lines = sys.stdin.read().split()
n = int(lines[0])
rows = []
for text in lines[1:n + 1]:
    name, runs = text.split(",")
    rows.append((int(runs), name))
print("Scorecard")
for runs, name in sorted(rows):
    print(f"{name},{runs}")
print(f"{n} batters")
