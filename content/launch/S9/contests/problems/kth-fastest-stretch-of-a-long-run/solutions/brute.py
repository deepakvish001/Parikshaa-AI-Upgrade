import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    paces = []
    for i in range(n):
        length, time = 0, 0
        for j in range(i, n):
            length += data[2 + 2 * j]
            time += data[3 + 2 * j]
            paces.append(time / length)
    paces.sort()
    print("%.9f" % paces[k - 1])


main()
