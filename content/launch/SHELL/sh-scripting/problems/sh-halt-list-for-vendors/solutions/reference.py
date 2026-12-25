import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, k = map(int, lines[0].split())
    count = total = 0
    for i in range(1, n + 1):
        h, name = lines[i].split(" ", 1)
        if int(h) >= k:
            print(name)
            count += 1
            total += int(h)
    print(count, total)


main()
