import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        b, c, d = data[1 + 3 * i: 4 + 3 * i]
        h, m = int(b[:2]), int(b[3:])
        used = 0
        while "%02d:%02d" % (h, m) != c:
            used += 1
            m += 1
            if m == 60:
                m, h = 0, (h + 1) % 24
        print(int(d) - used if used <= int(d) else -1)


main()
