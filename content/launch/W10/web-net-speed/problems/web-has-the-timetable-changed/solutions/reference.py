import sys


def tags(text):
    """The list as pairs (weak, quoted part), read sign by sign."""
    found, inside, weak, word = [], False, False, []
    before = ""
    for c in text:
        if inside:
            if c == '"':
                found.append((weak, "".join(word)))
                inside = False
            else:
                word.append(c)
        elif c == '"':
            weak, inside, word = before == "/", True, []
        before = c
    return found


def status(method, headers, mine, changed):
    reading = method in ("GET", "HEAD")
    weak, name = mine
    rule = headers.get("If-Match")
    if rule is not None and rule != "*":
        if weak or (False, name) not in tags(rule):
            return 412
    rule = headers.get("If-None-Match")
    if rule is None:
        since = headers.get("If-Modified-Since")
        same = reading and since is not None and int(since) >= changed
    else:
        same = rule == "*" or name in [x for _, x in tags(rule)]
    if same:
        return 304 if reading else 412
    return 200 if reading else 204


def main():
    rows = iter(sys.stdin.read().split("\n"))
    out = []
    for _ in range(int(next(rows))):
        tag, changed, size, q = next(rows).split(" ")
        for _ in range(int(q)):
            method, k = next(rows).split(" ")
            headers = dict(next(rows).split(": ", 1) for _ in range(int(k)))
            code = status(method, headers, tags(tag)[0], int(changed))
            out.append("%d %s" % (code, size if code == 200 and method == "GET" else 0))
    print("\n".join(out))


main()
