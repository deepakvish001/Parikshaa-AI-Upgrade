import base64
import re
import sys

rows = sys.stdin.buffer.read().decode("utf-8").split("\n")
u, k, q = map(int, rows[0].split())
doors, known, tokens = {}, set(), {}
for row in rows[1:u + 1]:
    name, paths, password = row.split(" ", 2)
    doors[name] = paths.split(",")
    known.add(name + ":" + password)
for row in rows[u + 1:u + k + 1]:
    token, name, until = row.split(" ")
    tokens[token] = (name, int(until))


def who(header, now):
    m = re.fullmatch(r"(?i:basic) (\S+)", header)
    if m:
        pair = base64.b64decode(m.group(1)).decode("utf-8")
        # a known name has no colon, so the whole pair can be compared
        return pair.partition(":")[0] if pair in known else None
    m = re.fullmatch(r"(?i:bearer) (\S+)", header)
    if m:
        name, until = tokens.get(m.group(1), (None, 0))
        return name if now < until else None
    return None


for row in rows[u + k + 1:u + k + q + 1]:
    now, path, header = row.split(" ", 2)
    name = who(header, int(now))
    print("401" if name is None else "200 " + name if path in doors[name] else "403")
