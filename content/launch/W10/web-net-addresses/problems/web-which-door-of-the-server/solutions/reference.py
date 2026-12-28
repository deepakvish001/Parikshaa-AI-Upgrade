import sys
from urllib.parse import urlsplit

rows = sys.stdin.read().split("\n")
visited = []
for row in rows[1:int(rows[0]) + 1]:
    u = urlsplit(row)
    number = u.port
    if number is None:
        number = 21 if u.scheme == "ftp" else 443 if u.scheme in ("https", "wss") else 80
    print(number)
    visited.append((u.hostname, number))
print(len(set(visited)))
