import sys


def main():
    data = sys.stdin.read().split()
    line = [int(x) for x in data[1:]]
    out = []
    while line:
        passed, best = 0, -1
        for i, code in enumerate(line):
            if code & passed == 0 and (best < 0 or code < line[best]):
                best = i
            passed |= code
        out.append(line.pop(best))
    print(*out)


main()
