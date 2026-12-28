import sys


def bits(address):
    return "".join(format(int(part), "08b") for part in address.split("."))


def main():
    rows = sys.stdin.read().split("\n")
    r, q = map(int, rows[0].split())
    at = 1
    routes = [None]
    for _ in range(r):
        m = int(rows[at])
        known = {}
        for row in rows[at + 1:at + 1 + m]:
            block, target = row.split()
            address, p = block.split("/")
            known[bits(address)[:int(p)]] = target
        sizes = sorted({len(k) for k in known}, reverse=True)
        routes.append((known, sizes))
        at += 1 + m
    memo = {}
    out = []
    for row in rows[at:at + q]:
        a, address, c = row.split()
        router, left, goal = int(a), int(c), bits(address)
        while True:
            key = (router, goal)
            if key not in memo:
                known, sizes = routes[router]
                memo[key] = next((known[goal[:s]] for s in sizes if goal[:s] in known), None)
            target = memo[key]
            if target is None:
                out.append("%d no route" % router)
                break
            if target == "here":
                out.append("%d delivered" % router)
                break
            if left == 1:
                out.append("%d hop limit" % router)
                break
            left -= 1
            router = int(target)
    print("\n".join(out))


main()
