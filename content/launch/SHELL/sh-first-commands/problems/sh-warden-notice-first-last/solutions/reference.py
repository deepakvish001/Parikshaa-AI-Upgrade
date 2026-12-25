import sys


def main():
    rows = sys.stdin.read().split("\n")
    if rows and rows[-1] == "":
        rows.pop()
    print("title: [" + rows[0] + "]")
    print("sign: [" + rows[-1] + "]")
    print("title length:", len(rows[0]))
    print("lines:", len(rows))


main()
