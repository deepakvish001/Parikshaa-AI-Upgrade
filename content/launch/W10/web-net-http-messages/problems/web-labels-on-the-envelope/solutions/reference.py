import re
import sys

FIELD = re.compile(r"([^:]+):[ \t]*(.*?)[ \t]*$")


def main():
    feed = iter(sys.stdin.read().split("\n"))
    out = []
    for _ in range(int(next(feed))):
        plain, cookies = {}, []
        for _ in range(int(next(feed))):
            name, value = FIELD.match(next(feed)).groups()
            name = name.casefold()
            if name == "set-cookie":
                cookies.append("[" + value + "]")
            elif name in plain:
                plain[name] += ", " + value
            else:
                plain[name] = value
        for _ in range(int(next(feed))):
            name = next(feed).casefold()
            if name == "set-cookie" and cookies:
                out += cookies
            else:
                out.append("[" + plain[name] + "]" if name in plain else "none")
    print("\n".join(out))


main()
