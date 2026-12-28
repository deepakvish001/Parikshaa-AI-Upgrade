import sys


def bits(address):
    return "".join(format(int(x), "08b") for x in address.split("."))


def dotted(b):
    return ".".join(str(int(b[i:i + 8], 2)) for i in range(0, 32, 8))


def main():
    rows = sys.stdin.read().split("\n")
    out = []
    for i in range(int(rows[0])):
        address, p = rows[1 + 3 * i].split("/")
        p = int(p)
        head = bits(address)[:p]
        free = 32 - p
        out.append("%s %s %d" % (dotted(head + "0" * free), dotted(head + "1" * free), 1 << free))
        out.append(" ".join("yes" if bits(a).startswith(head) else "no" for a in rows[3 + 3 * i].split()))
    print("\n".join(out))


main()
