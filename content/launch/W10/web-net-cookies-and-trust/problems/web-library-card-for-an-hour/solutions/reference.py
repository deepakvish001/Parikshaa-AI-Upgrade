import sys

rows = sys.stdin.read().split("\n")
n, idle, total = map(int, rows[0].split())
owner, hard_end, soft_end = {}, {}, {}
for row in rows[1:n + 1]:
    kind, time, *rest = row.split()
    now = int(time)
    if kind == "login":
        user, new, old = rest
        soft_end[old] = 0
        owner[new], hard_end[new], soft_end[new] = user, now + total, now + idle
    elif kind == "logout":
        soft_end[rest[0]] = 0
    else:
        card = rest[0]
        # still inside both ends: the soft end moves on, the hard one stays
        if card in owner and now < min(hard_end[card], soft_end[card]):
            soft_end[card] = now + idle
            print(owner[card])
        else:
            print("login again")
