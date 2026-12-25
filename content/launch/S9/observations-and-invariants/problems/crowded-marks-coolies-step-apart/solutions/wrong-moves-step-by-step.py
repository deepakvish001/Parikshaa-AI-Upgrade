import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    at = {}
    for i in range(n):
        x, c = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        at[x] = at.get(x, 0) + c
    work = [x for x in at if at[x] >= 2]
    while work:
        x = work.pop()
        pairs = at[x] // 2
        if pairs == 0:
            continue
        at[x] -= 2 * pairs
        for y in (x - 1, x + 1):
            at[y] = at.get(y, 0) + pairs
            if at[y] >= 2:
                work.append(y)
    runs = []
    for x in sorted(at):
        if at[x] == 0:
            continue
        if runs and runs[-1][1] == x - 1:
            runs[-1][1] = x
        else:
            runs.append([x, x])
    print(len(runs))
    for l, r in runs:
        print(l, r)


main()
