import sys


def main():
    data = sys.stdin.read().split()
    count = {}
    for code in data[1:1 + int(data[0])]:
        count[code] = count.get(code, 0) + 1
    for code in sorted(count):
        print(code, count[code])


main()
