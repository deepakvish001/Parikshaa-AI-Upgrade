import sys


def main():
    data = sys.stdin.read().split()
    n, L = int(data[0]), int(data[1])
    runners = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    front, back = max(runners), min(runners)
    width = front[0] - back[0]
    if width <= L:
        print(0)
    elif front[1] >= back[1]:
        print(-1)
    else:
        print("%.9f" % ((width - L) / (back[1] - front[1])))


main()
