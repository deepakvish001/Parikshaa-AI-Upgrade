import json
import re
import sys

HEX = re.compile(rb"%([0-9A-Fa-f]{2})")


def plain(raw):
    raw = raw.replace(b"+", b" ")
    return HEX.sub(lambda m: bytes.fromhex(m.group(1).decode()), raw).decode("utf-8")


def main():
    rows = iter(sys.stdin.buffer.read().split(b"\n"))
    out = []
    for _ in range(int(next(rows))):
        pairs = []
        for piece in next(rows)[1:].split(b"&"):
            if piece:
                name, _, value = piece.partition(b"=")
                pairs.append((plain(name), plain(value)))
        for _ in range(int(next(rows))):
            asked = json.loads(next(rows).decode("utf-8"))
            found = [v for n, v in pairs if n == asked]
            out.append(json.dumps(found, ensure_ascii=False, separators=(",", ":")))
    sys.stdout.buffer.write(("\n".join(out) + "\n").encode("utf-8"))


main()
