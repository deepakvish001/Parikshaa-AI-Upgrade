import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    for k in range(q):
        at, t = data[2 + 2 * k], data[3 + 2 * k]
        still = 0
        for second in range(1, t + 1):
            if at % 2 == second % 2:
                if at < n:
                    at += 1
                else:
                    still += 1
            else:
                if at > 1:
                    at -= 1
                else:
                    still += 1
        print(at, still)


main()
