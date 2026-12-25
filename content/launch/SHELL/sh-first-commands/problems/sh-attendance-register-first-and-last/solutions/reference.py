import sys

names = sys.stdin.read().split("\n")
if names[-1] == "":
    names.pop()
print(len(names))
for name in (names[0], names[-1]):
    print(" ".join(name.split()).upper())
