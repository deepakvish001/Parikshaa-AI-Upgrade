import sys


def main():
    data = sys.stdin.read().split()
    start = tuple(int(x) for x in data[1:])
    seen = {start}
    todo = [start]
    while todo:
        row = todo.pop()
        for i in range(1, len(row) - 1):
            nxt = list(row)
            nxt[i - 1] ^= row[i]
            nxt[i + 1] ^= row[i]
            nxt = tuple(nxt)
            if nxt not in seen:
                seen.add(nxt)
                todo.append(nxt)
    print(len(seen) % 1000000007)


main()
