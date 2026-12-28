import re
import sys

ITEM = re.compile(r"([^\s,;/]+)/([^\s,;]+)(?: ?; ?q=([01])(?:\.([0-9]{1,3}))?)?", re.I)


def main():
    rows = sys.stdin.read().split("\n")
    out = []
    for c in range(int(rows[0])):
        accept, forms = rows[1 + 2 * c], rows[2 + 2 * c].split()
        if accept == "":
            out.append(forms[0])
            continue
        ranges = []
        for m in ITEM.finditer(accept):
            kind, sub, whole, part = m.groups()
            weight = 1000 if whole is None else int(whole) * 1000 + int((part or "").ljust(3, "0"))
            ranges.append((kind.lower(), sub.lower(), weight))
        scores = []
        for form in forms:
            kind, sub = form.lower().split("/")
            fits = [((s != "*") + (k != "*"), w) for k, s, w in ranges if k in ("*", kind) and s in ("*", sub)]
            scores.append(max(fits)[1] if fits else 0)
        best = max(scores)
        out.append(forms[scores.index(best)] if best else "406")
    print("\n".join(out))


main()
