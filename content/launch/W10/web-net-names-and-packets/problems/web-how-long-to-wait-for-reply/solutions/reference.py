import sys


def main():
    rows = sys.stdin.read().split("\n")
    smooth = swing = None
    rto = 1000.0
    out = []
    for row in rows[1:1 + int(rows[0])]:
        word, *rest = row.split()
        if word == "timeout":
            rto = min(60000.0, rto + rto)
        elif word == "once":
            r = float(rest[0])
            if smooth is None:
                smooth, swing = r, r / 2
            else:
                error = r - smooth
                swing += (abs(error) - swing) / 4
                smooth += error / 8
            rto = min(60000.0, max(1000.0, smooth + 4 * swing))
        out.append("%.6f" % rto)
    print("\n".join(out))


main()
