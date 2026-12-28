import re
import sys

SHAPE = re.compile(r"(https?)://([^/?#:]*)(?::([0-9]*))?([^?#]*)(\?[^#]*)?(?:#.*)?", re.I)
KEEP = set("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~")


def percent(text):
    head, *rest = text.split("%")
    out = [head]
    for part in rest:
        c = chr(int(part[:2], 16))
        out.append((c if c in KEEP else "%" + part[:2].upper()) + part[2:])
    return "".join(out)


def form(address):
    scheme, host, port, path, query = SHAPE.fullmatch(address).groups()
    scheme = scheme.lower()
    if (scheme, port) in (("http", "80"), ("https", "443")) or not port:
        port = None
    steps = []
    found = re.findall(r"/[^/]*", percent(path) or "/")
    for step in found:
        if step == "/..":
            del steps[-1:]
        elif step != "/.":
            steps.append(step)
    if found[-1] in ("/.", "/.."):
        steps.append("/")
    return scheme, host.lower(), port, "".join(steps), query if query is None else percent(query)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    out = []
    for _ in range(int(rows[0])):
        n = int(rows[at])
        place = {}
        answer = [place.setdefault(form(a), i) for i, a in enumerate(rows[at + 1:at + 1 + n], 1)]
        at += 1 + n
        out.append(" ".join(map(str, answer)))
        out.append(str(len(place)))
    print("\n".join(out))


main()
