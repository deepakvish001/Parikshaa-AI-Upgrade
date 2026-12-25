import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])
    booked = set(map(int, data[2:2 + a]))
    scanned = set(map(int, data[2 + a:2 + a + b]))
    for x in sorted(booked - scanned):
        print("MISSING", x)
    for x in sorted(scanned - booked):
        print("EXTRA", x)
    print("OK", len(booked & scanned))


main()
