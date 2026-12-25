import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p, a = data[0], data[1], data[2:]
    total = 0
    for b in range(30):
        teach, drop = 0, 0
        for x in a:
            if (x // 2 ** b) % 2 == 0:
                teach += 1
            else:
                drop = p
        total += teach if teach < drop else drop
    print(total)


main()
