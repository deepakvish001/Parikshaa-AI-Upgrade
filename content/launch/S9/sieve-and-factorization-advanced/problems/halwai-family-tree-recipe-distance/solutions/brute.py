import sys


def path(x):
    out = [x]
    while x > 1:
        p = 2
        while x % p:
            p += 1
        x //= p
        out.append(x)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        first = path(data[1 + 2 * i])
        second = path(data[2 + 2 * i])
        for steps, node in enumerate(first):
            if node in second:
                print(steps + second.index(node))
                break


main()
