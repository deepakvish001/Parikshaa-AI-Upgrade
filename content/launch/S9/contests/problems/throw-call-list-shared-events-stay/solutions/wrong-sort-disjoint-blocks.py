import sys


def main():
    data = sys.stdin.read().split()
    out, block, used = [], [], 0
    for code in map(int, data[1:]):
        if code & used:
            out += sorted(block)
            block, used = [], 0
        block.append(code)
        used |= code
    out += sorted(block)
    print(*out)


main()
