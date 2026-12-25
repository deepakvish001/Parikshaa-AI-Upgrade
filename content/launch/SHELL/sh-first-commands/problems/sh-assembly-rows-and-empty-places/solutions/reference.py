import sys

data = sys.stdin.read().split()
for i in range(int(data[0])):
    s, k = int(data[2 * i + 1]), int(data[2 * i + 2])
    full, left = divmod(s, k)
    empty = k - left if left else 0
    print(full, left, empty)
