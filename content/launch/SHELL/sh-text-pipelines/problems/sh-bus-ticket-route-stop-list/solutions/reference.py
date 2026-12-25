import sys

words = sys.stdin.read().split()
n = int(words[0])
seen = set()
for text in words[1:n + 1]:
    _, route, stop = text.split(",")
    seen.add((int(route), stop))
for route, stop in sorted(seen):
    print(f"{route},{stop}")
print("pairs:", len(seen))
