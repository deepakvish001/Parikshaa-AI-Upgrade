import sys


def triple(address):
    scheme, rest = address.split("://", 1)
    host, _, port = rest.partition("/")[0].partition(":")
    scheme = scheme.lower()
    return scheme, host.lower(), int(port) if port else {"http": 80, "https": 443}[scheme]


def written(origin):
    scheme, host, port = origin
    return scheme + "://" + host + ("" if (scheme, port) in (("http", 80), ("https", 443)) else ":%d" % port)


def refuses(reply, me, login):
    told = reply.get("access-control-allow-origin")
    if login:
        return told != me or reply.get("access-control-allow-credentials") != "true"
    return told not in ("*", me)


def judge(page, method, url, login, asked, status, pre, real):
    if triple(page) == triple(url):
        return "same origin"
    me = written(triple(page))
    needs = set()
    for name, value in asked.items():
        if name == "content-type":
            kind = value.partition(";")[0].strip(" ").lower()
            if kind in ("text/plain", "multipart/form-data", "application/x-www-form-urlencoded"):
                continue
        elif name in ("accept", "accept-language", "content-language"):
            continue
        needs.add(name)
    asks = bool(needs) or method not in ("GET", "HEAD", "POST")
    if asks:
        if status // 100 != 2 or refuses(pre, me, login):
            return "blocked: preflight"
        verbs = {x.strip(" ") for x in pre.get("access-control-allow-methods", "").split(",")} | {"GET", "HEAD", "POST"}
        names = {x.strip(" ").lower() for x in pre.get("access-control-allow-headers", "").split(",")}
        if not login and "*" in verbs:
            verbs.add(method)
        if not login and "*" in names:
            names |= needs - {"authorization"}
        if method not in verbs or not needs <= names:
            return "blocked: preflight"
    if refuses(real, me, login):
        return "blocked: answer"
    return "allowed after preflight" if asks else "allowed"


def main():
    rows = iter(sys.stdin.read().split("\n"))

    def heads(count):
        found = {}
        for _ in range(count):
            name, _, value = next(rows).partition(":")
            found[name.lower()] = value.strip(" ")
        return found

    out = []
    for _ in range(int(next(rows))):
        page = next(rows)
        method, url, login = next(rows).split(" ")
        asked = heads(int(next(rows)))
        status, k = map(int, next(rows).split())
        pre = heads(k)
        real = heads(int(next(rows)))
        out.append(judge(page, method, url, login == "yes", asked, status, pre, real))
    print("\n".join(out))


main()
