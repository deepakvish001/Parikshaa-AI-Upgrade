import json
import sys


def size(text):
    total = 0
    for c in text:
        v = ord(c)
        total += 1 + (v > 127) + (v > 2047) + (v > 65535)
    return total


def main():
    rows = sys.stdin.buffer.read().decode("utf-8").split("\n")
    at = 1
    out = []
    for _ in range(int(rows[0])):
        method, status, reason = rows[at].split(" ", 2)
        h = int(rows[at + 1])
        given = rows[at + 2:at + 2 + h]
        body = json.loads(rows[at + 2 + h])
        at += 3 + h
        bare = status in ("204", "304")
        text = "HTTP/1.1 " + status + " " + reason + "\r\n"
        for g in given:
            text += g + "\r\n"
        if not bare:
            text += "Content-Length: %d\r\n" % size(body)
        text += "\r\n"
        if not bare and method != "HEAD":
            text += body
        out.append(json.dumps(text, ensure_ascii=False))
    sys.stdout.buffer.write(("\n".join(out) + "\n").encode("utf-8"))


main()
