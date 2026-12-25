import sys


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    row = tuple(int(x) for x in data[2 : 2 + n])
    seen = {}
    history = []
    step = 0
    while step < t and row not in seen:
        seen[row] = step
        history.append(row)
        row = tuple((row[i - 1] if i > 0 else 0) ^ (row[i + 1] if i + 1 < n else 0) for i in range(n))
        step += 1
    if step < t:
        first = seen[row]
        row = history[first + (t - first) % (step - first)]
    print(*row)


main()
