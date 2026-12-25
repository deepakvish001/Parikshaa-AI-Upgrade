import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    walks = 0
    moved = True
    while moved:
        moved = False
        for i in range(len(a) - 1):
            if a[i] > a[i + 1]:
                a[i] -= 1
                a[i + 1] += 1
                walks += 1
                moved = True
    print(walks)


main()
