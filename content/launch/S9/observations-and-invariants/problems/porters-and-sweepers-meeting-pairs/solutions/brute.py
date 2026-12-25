import sys


def main():
    data = sys.stdin.read().split()
    rows, cols, k = int(data[0]), int(data[1]), int(data[2])
    who = [(data[3 + 3 * i], int(data[4 + 3 * i]) - 1, int(data[5 + 3 * i]) - 1) for i in range(k)]
    side = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    corner = [(1, 1), (1, -1), (-1, 1), (-1, -1)]

    def steps(t, r, c):
        for dr, dc in side if t == "P" else corner:
            if 0 <= r + dr < rows and 0 <= c + dc < cols:
                yield r + dr, c + dc

    total = 0
    for i in range(k):
        for j in range(i + 1, k):
            a, b = who[i], who[j]
            seen = {((a[1], a[2]), (b[1], b[2]))}
            todo = list(seen)
            met = False
            while todo and not met:
                x, y = todo.pop()
                if x == y:
                    met = True
                for nx in steps(a[0], *x):
                    for ny in steps(b[0], *y):
                        if (nx, ny) not in seen:
                            seen.add((nx, ny))
                            todo.append((nx, ny))
            total += met
    print(total)


main()
