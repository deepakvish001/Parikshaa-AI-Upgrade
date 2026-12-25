import sys


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        l, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        text = "".join(str(x) for x in range(l, r + 1))
        while len(text) > 1:
            text = str(sum(int(c) for c in text))
        print(text)


main()
