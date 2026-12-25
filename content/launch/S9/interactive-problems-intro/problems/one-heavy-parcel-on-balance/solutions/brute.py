import sys


def main():
    n, p = map(int, sys.stdin.read().split())

    def load(i):
        return 2 if i == p else 1

    if p:
        for i in range(2, n + 1):
            if load(1) > load(i):
                print(1)
                return
            if load(i) > load(1):
                print(i)
                return
    print(0)


main()
