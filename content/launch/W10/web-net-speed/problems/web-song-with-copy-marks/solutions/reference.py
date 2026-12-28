import re
import sys


def song(row):
    text = bytearray()
    cost = 0
    for word, back, length in re.findall(r"([a-z_]+)|\((\d+),(\d+)\)", row):
        if word:
            text += word.encode()
            cost += len(word)
            continue
        back, length = int(back), int(length)
        if back > len(text):
            return "broken"
        block = bytes(text[len(text) - back:])
        # the copied part is this block, repeated for as long as needed
        full, rest = divmod(length, back)
        text += block * full + block[:rest]
        cost += 3
    return "%s %d" % (text.decode(), len(text) - cost)


def main():
    rows = sys.stdin.read().split("\n")
    print("\n".join(song(row) for row in rows[1:1 + int(rows[0])]))


main()
