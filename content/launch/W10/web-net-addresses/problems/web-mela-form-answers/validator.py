import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import json
from urllib.parse import unquote_to_bytes


def fine(part):
    try:
        text = unquote_to_bytes(part.replace("+", " ")).decode("utf-8")
    except UnicodeDecodeError:
        return False
    return all(ord(c) >= 32 and not 127 <= ord(c) < 160 and ord(c) != 0xFEFF for c in text)


t = ints(1, 1, 200)[0]
total = 0
for _ in range(t):
    text = line()
    need(text[:1] == "?", "the text starts with a question mark")
    text = text[1:]
    total += len(text)
    need(all(33 <= ord(c) <= 126 and c != "#" for c in text), "a character is not allowed")
    for piece in text.split("&"):
        name, _, value = piece.partition("=")
        need(fine(name) and fine(value), "the bytes are not fitting UTF-8")
    q = ints(1, 1, 10)[0]
    names = set()
    for _ in range(q):
        raw = line()
        try:
            name = json.loads(raw)
        except ValueError:
            need(False, "a name is not a JSON string")
        need(isinstance(name, str) and json.dumps(name, ensure_ascii=False) == raw, "a name is not in plain quotes")
        names.add(name)
    need(len(names) == q, "a name is asked twice")
need(total <= 200000, "the texts are too long together")

need(AT == len(DATA), "extra lines at the end")
