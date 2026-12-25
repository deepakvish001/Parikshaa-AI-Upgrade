import sys


def main():
    data = sys.stdin.read().split()
    line = [int(x) for x in data[1:]]
    for _ in range(30):
        for i in range(len(line) - 1):
            if line[i] > line[i + 1] and line[i] & line[i + 1] == 0:
                line[i], line[i + 1] = line[i + 1], line[i]
    print(*line)


main()
