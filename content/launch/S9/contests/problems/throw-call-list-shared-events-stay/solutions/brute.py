import sys


def main():
    data = sys.stdin.read().split()
    start = tuple(int(x) for x in data[1:])
    seen = {start}
    todo = [start]
    while todo:
        line = todo.pop()
        for i in range(len(line) - 1):
            if line[i] & line[i + 1] == 0:
                other = line[:i] + (line[i + 1], line[i]) + line[i + 2:]
                if other not in seen:
                    seen.add(other)
                    todo.append(other)
    print(*min(seen))


main()
