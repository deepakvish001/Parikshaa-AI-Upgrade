import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, size, kind = A[1], A[2], A[3]
ascii_words = ["idli", "dosa", "chai", "poha", "2 roti", "\"hot\"", "a\\b", "curd,", "line\n", "tab\there", "\r\n", "0"]
wide = ["₹40", "नमस्ते", "é", "ñ", "चाय", "தோசை", "ಅನ್ನ", "ভাত", "½", "£", "€9", "中"]
big = ["🍛", "🍵", "👍🏽", "👨‍👩‍👧", "𝒜"]
edge = ["\u007f", "\u0080", "\u07ff", "\u0800", "\ud7ff", "\ue000", "\uffff", "\U00010000", "\U0010ffff"]
pools = {"ascii": ascii_words, "wide": wide, "big": big, "edge": edge}
reasons = {200: "OK", 201: "Created", 204: "No Content", 304: "Not Modified", 404: "Not Found", 500: "Internal Server Error", 205: "Reset Content", 303: "See Other", 400: "Bad Request", 503: "Service Unavailable"}
names = [("Content-Type", "text/plain; charset=utf-8"), ("X-Kitchen", "Block: B"), ("Cache-Control", "no-cache"), ("Set-Cookie", "plate=7; Path=/"), ("Set-Cookie", "spoon=2"), ("ETag", "\"m-14\""), ("server", "Tiffin/2"), ("Location", "/menu/9")]
out = [str(t)]
for _ in range(t):
    status = rng.choice(list(reasons))
    if kind == "bare":
        status = rng.choice([204, 304, 304, 204, 200, 303])
    if kind in ("large", "ascii"):
        status = 200
    method = rng.choice(["GET", "GET", "POST", "PUT", "DELETE", "HEAD"])
    if kind == "head":
        method = "HEAD"
    if kind == "large":
        method = rng.choice(["GET", "HEAD"])
    h = rng.randint(0, 8 if kind == "headers" else 3)
    pool = pools.get(kind) or ascii_words + wide + big + edge
    body = ""
    want = size if kind == "large" else rng.randint(0, size)
    while len(body) < want:
        body += rng.choice(pool) + rng.choice(["", " "])
    body = body[:want]
    if rng.random() < 0.1 and kind != "large":
        body = ""
    out += ["%s %d %s" % (method, status, reasons[status]), str(h)]
    out += ["%s: %s" % rng.choice(names) for _ in range(h)]
    while "  " in body:
        body = body.replace("  ", " ")
    out.append(json.dumps(body, ensure_ascii=False))
sys.stdout.reconfigure(encoding="utf-8")
print("\n".join(out))
