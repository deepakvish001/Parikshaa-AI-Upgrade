import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json

n, size, cut, kind = A[1], A[2], A[3], A[4]
END = "\r\n"
words = ["chai", "2 samosa", "ginger", "\r\n", "0\r\n\r\n", "HTTP/1.1 200 OK\r\n", "bun;", "5\r\n", "\n", "\r", "Content-Length: 3\r\n\r\n", "a", "{\"cup\":1}", "\\"]


def letters(k):
    text = ""
    while len(text) < k:
        text += rng.choice(words) if kind != "plain" else rng.choice("abcdefgh")
    return text[:k]


def name(x):
    return rng.choice([x, x, x.lower(), x.upper()])


def chunks(body):
    out, at = "", 0
    while at < len(body):
        k = 1 if kind in ("ones", "onechunks") else min(len(body) - at, rng.choice([1, 2, 9, 10, 11, 15, 16, 17, 31, 40, 300]))
        part = body[at:at + k]
        at += len(part)
        head = rng.choice(["%x", "%X", "%x", "00%x"]) % len(part) if kind != "ones" else "1"
        if rng.random() < 0.15 and kind != "ones":
            head += rng.choice([";fresh", ";cup=big", ";a=1;b=2"])
        out += head + END + part + END
    out += rng.choice(["0", "0", "000", "0;end"]) + END
    if rng.random() < 0.35:
        out += "".join(rng.choice(["X-Sum: 12", "Content-Length: 4", "Kettle: on"]) + END for _ in range(rng.randint(1, 2)))
    return out + END


methods, text = [], ""
for i in range(n):
    if kind in ("ones", "onechunks", "onelength"):
        methods.append("GET")
    elif kind == "head":
        methods.append(rng.choice(["HEAD", "HEAD", "GET"]))
    else:
        methods.append(rng.choice(["GET", "GET", "POST", "PUT", "DELETE", "HEAD"]))
    while rng.random() < {"news": 0.6, "ones": 0, "onechunks": 0, "onelength": 0}.get(kind, 0.08):
        code = rng.choice(["100 Continue", "103 Early Hints", "102 Processing", "199 Soon"])
        text += "HTTP/1.1 " + code + END + rng.choice(["", "Link: /cup.css" + END, "X-Day: Mon" + END + "x: y" + END]) + END
    body = letters(size if kind in ("ones", "onechunks", "onelength") else rng.choice([0, rng.randint(0, size), rng.randint(0, size)]))
    code = rng.choice(["200 OK"] * 4 + ["404 Not Found", "500 Kettle Broken", "201 Created", "205 Empty", "304 Not Modified", "204 No Content"])
    if kind == "quiet":
        code = rng.choice(["304 Not Modified", "204 No Content", "200 OK"])
    if kind in ("ones", "onechunks", "onelength"):
        code = "200 OK"
    fields = [rng.choice(["Server: Stall/1", "X-Cup: small:1", "Date: today", "X-Content-Length: 9"]) for _ in range(rng.randint(0, 2))]
    chunky = rng.random() < {"chunks": 0.9, "ones": 1, "onechunks": 1, "onelength": 0, "plain": 0.3}.get(kind, 0.5)
    if code[:3] == "204":
        after = ""
    elif chunky:
        fields.append(name("Transfer-Encoding") + ": " + rng.choice(["chunked", "chunked", "Chunked", "CHUNKED"]))
        if rng.random() < 0.15:
            fields.insert(rng.randint(0, len(fields)), "Content-Length: %d" % rng.randint(1, 30))
        after = chunks(body)
    else:
        fields.append(name("Content-Length") + ": %d" % len(body))
        after = body
    if code[:3] == "304" or methods[-1] == "HEAD":
        after = ""
    rng.shuffle(fields)
    text += "HTTP/1.1 " + code + END + "".join(x + END for x in fields) + END + after
if kind not in ("ones", "onechunks", "onelength") and rng.random() < 0.3:
    text = text[:rng.randint(0, len(text))]
elif rng.random() < 0.3:
    text = text[:-1]
text = text.replace("  ", " ")
pieces, at = [], 0
while at < len(text):
    if cut == 0:
        k = len(text)
    elif cut == -1:
        k = text.find("\r", at) - at + rng.choice([0, 1, 2])
        k = max(1, k) if text.find("\r", at) >= 0 else len(text)
    elif cut == 1:
        k = 1
    else:
        k = rng.randint(1, cut)
        if rng.random() < 0.05:
            pieces.append("")
    pieces.append(text[at:at + k])
    at += k
if not pieces:
    pieces = [""]
if rng.random() < 0.3 and kind != "ones":
    pieces.append("")
print("%d %d" % (n, len(pieces)))
print(" ".join(methods))
print("\n".join(json.dumps(x) for x in pieces))
