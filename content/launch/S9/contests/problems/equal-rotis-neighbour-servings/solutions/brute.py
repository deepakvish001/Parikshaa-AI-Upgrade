import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = tuple(int(x) for x in data[1:n + 1])
    cap = sum(start) + max(start)
    seen = {start}
    level = [start]
    steps = 0
    while level:
        later = []
        for row in level:
            if min(row) == max(row):
                print(steps)
                return
            for i in range(n - 1):
                if row[i] < cap and row[i + 1] < cap:
                    new = row[:i] + (row[i] + 1, row[i + 1] + 1) + row[i + 2:]
                    if new not in seen:
                        seen.add(new)
                        later.append(new)
        level = later
        steps += 1
    print(-1)


main()
