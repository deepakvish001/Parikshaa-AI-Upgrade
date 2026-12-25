import sys


def main():
    data = sys.stdin.read().split()
    start = tuple(int(x) for x in data[1:])
    seen = {start}
    todo = [start]
    while todo:
        now = todo.pop()
        for i in range(len(now) - 2):
            x, y, z = now[i:i + 3]
            nxt = now[:i] + (y, z, x) + now[i + 3:]
            if nxt not in seen:
                seen.add(nxt)
                todo.append(nxt)
    print(*min(seen))


main()
