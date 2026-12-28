import sys


def main():
    rows = sys.stdin.read().split("\n")
    words = [None] * 40002
    ready = 0  # pieces 1 to ready have been handed over
    out = []
    for row in rows[1:1 + int(rows[0])]:
        number, word = row.split()
        words[int(number)] = word
        upto = ready
        while words[upto + 1] is not None:
            upto += 1
        given = words[ready + 1:upto + 1]
        ready = upto
        out.append("udp %s | tcp %s" % (word, " ".join(given) or "-"))
    print("\n".join(out))


main()
