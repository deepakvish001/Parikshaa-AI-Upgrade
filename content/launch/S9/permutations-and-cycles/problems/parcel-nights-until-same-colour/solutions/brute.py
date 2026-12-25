import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:n + 1]]
    c = data[n + 1:]
    out = []
    for i in range(n):
        at, t = p[i] - 1, 1
        while c[at] != c[i]:
            at = p[at] - 1
            t += 1
        out.append(t)
    print(*out)


main()
