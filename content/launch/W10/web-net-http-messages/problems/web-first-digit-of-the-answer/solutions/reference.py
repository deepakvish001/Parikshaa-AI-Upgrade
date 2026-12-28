import sys


def main():
    rows = sys.stdin.read().split("\n")
    known = rows[1].split()
    table = {}
    for number in range(100, 600):
        text = str(number)
        table[text] = text if text in known else text[0] + "00"
    log = rows[3].split()
    print("\n".join(table[c] for c in log))
    firsts = "".join(c[0] for c in log)
    print(*[firsts.count(d) for d in "12345"])


main()
