import re
import sys


def verdict(place, total, value):
    life = {}
    flags = set()
    for m in re.finditer(r"([A-Za-z0-9-]+)(?:=([A-Za-z0-9-]*))?", value):
        word = m.group(1).lower()
        if m.group(2) is None:
            flags.add(word)
        elif word in ("max-age", "s-maxage"):
            life[word] = int(m.group(2))
    banned = {"no-store", "private"} if place == "shared" else {"no-store"}
    if flags & banned:
        return "not stored"
    seconds = life.get("max-age", 0)
    if place == "shared":
        seconds = life.get("s-maxage", seconds)
    # a list without a lifetime behaves like one with lifetime 0
    return "ask" if "no-cache" in flags or total >= seconds else "use"


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:1 + int(rows[0])]:
        place, age, passed, value = row.split(" ", 3)
        print(verdict(place, int(age) + int(passed), "" if value == "-" else value))


main()
