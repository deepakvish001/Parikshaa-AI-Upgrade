import sys


def main():
    data = sys.stdin.read().split()
    for t in range(int(data[0])):
        k, p = int(data[1 + 2 * t]), int(data[2 + 2 * t])
        whole = 2 * 10 ** k
        n = 1
        while True:
            m = max(0, ((2 * p - 1) * n + whole - 1) // whole)
            if m * whole < (2 * p + 1) * n:
                print(n, m)
                break
            n += 1


main()
