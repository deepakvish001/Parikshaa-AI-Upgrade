import re
import sys


def main():
    text = sys.stdin.read()
    first, rest = text.split("\n", 1)
    rows = rest.split("\n")
    for _ in range(int(first)):
        k = int(rows[0])
        whole = "\n".join(rows[1:k + 1]) + "\n"
        del rows[:k + 1]
        head = whole.partition("\n\n")[0]
        start, _, fields = head.partition("\n")
        m = re.fullmatch(r"(\S+) ([^?\s]+)(?:\?(\S*))? HTTP/1\.1", start)
        pairs = [f.split(": ", 1) for f in fields.split("\n")]
        host = [v for n, v in pairs if n == "Host"][0]
        print(m.group(1), m.group(2), m.group(3) or "-", host, len(pairs))


main()
