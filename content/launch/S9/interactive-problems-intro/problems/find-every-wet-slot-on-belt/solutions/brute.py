import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    wet = set(int(x) for x in data[2:])
    found = [x for x in range(1, n + 1) if x in wet]
    print(len(found))
    if found:
        print(*found)


main()
