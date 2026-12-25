import sys


def main():
    data = sys.stdin.read().split("\n")
    n, w = map(int, data[0].split())
    number = 0
    for text in reversed(data[1:1 + n]):
        pieces = [text[i:i + w] for i in range(0, len(text), w)] or [""]
        for piece in pieces:
            number += 1
            print(str(number) + ":" + piece)


main()
