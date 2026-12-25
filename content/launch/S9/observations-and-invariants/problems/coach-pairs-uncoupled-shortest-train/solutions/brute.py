import sys


def main():
    start = sys.stdin.readline().strip()
    seen = {start}
    todo = [start]
    while todo:
        s = todo.pop()
        for i in range(len(s) - 1):
            x, y = s[i], s[i + 1]
            if x == y:
                t = s[:i] + s[i + 2:]
            elif x != "b" and y != "b":
                t = s[:i] + y + x + s[i + 2:]
            else:
                continue
            if t not in seen:
                seen.add(t)
                todo.append(t)
    best = min(seen, key=lambda t: (len(t), t))
    print(best if best else "-")


main()
