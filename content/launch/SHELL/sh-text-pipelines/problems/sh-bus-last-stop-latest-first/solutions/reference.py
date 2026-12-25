import sys

words = sys.stdin.read().split()
n = int(words[0])
print("Newest first")
for i in range(n, 0, -1):
    print(words[i].split("-")[-1])
print("End of log")
