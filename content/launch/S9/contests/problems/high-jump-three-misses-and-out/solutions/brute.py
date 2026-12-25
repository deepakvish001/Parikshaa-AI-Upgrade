import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = data[2:n + 2]
    out = []
    for reach in data[n + 2:]:
        clear = miss = 0
        for height in h:
            if height <= reach:
                clear += 1
            else:
                miss += 1
                if miss == 3:
                    break
        out.append(clear)
    print(*out)


main()
