import sys

rows = sys.stdin.read().split("\n")
c, q = map(int, rows[0].split())
jar = [tuple(row.split()) for row in rows[1:c + 1]]


def homes(host):
    """The host itself, then every host above it."""
    names = host.split(".")
    return [".".join(names[i:]) for i in range(len(names))]


def shelves(path):
    """Every cookie path that covers this path."""
    found = {path}
    for i, sign in enumerate(path):
        if sign == "/":
            found.add(path[:i + 1])
            found.add(path[:i])
    return found


# the final order is the same for every request
order = sorted(range(c), key=lambda i: (-len(jar[i][3]), i))
for row in rows[c + 1:c + q + 1]:
    scheme, host, path = row.split()
    above, covers = set(homes(host)), shelves(path)
    line = []
    for i in order:
        pair, domain, wide, home, secure = jar[i]
        if home in covers and (secure == "any" or scheme == "https"):
            if domain == host if wide == "exact" else domain in above:
                line.append(pair)
    print("Cookie: " + "; ".join(line) if line else "none")
