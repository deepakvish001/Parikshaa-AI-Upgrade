import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:n + 2]
    out = []
    for k in range(q):
        l, r = data[n + 2 + 2 * k], data[n + 3 + 2 * k]
        box = a[l - 1:r]
        while len(box) > 1:
            x = box.pop()
            y = box.pop()
            box.append(abs(x - y))
        out.append("O" if box[0] % 2 else "E")
    print("".join(out))


main()
