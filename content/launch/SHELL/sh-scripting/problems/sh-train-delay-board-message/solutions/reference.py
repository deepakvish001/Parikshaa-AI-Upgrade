import sys


def main():
    data = sys.stdin.read().split()
    for word in data[1:]:
        d = int(word)
        if d >= 180:
            print("REFUND")
        elif d >= 16:
            print("LATE")
        elif d >= 1:
            print("SLIGHTLY LATE")
        elif d == 0:
            print("ON TIME")
        else:
            print("EARLY")


main()
