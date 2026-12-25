import sys


def cloak_room(m, q, ops):
    # ops is a list of (type, r). Return the answers of types 4 and 5 in order.
    own = [0] * (m + 1)
    stamp = [0] * (m + 1)
    checks, groups, singles = 0, 0, 0
    answers = []
    for kind, r in ops:
        if kind == 1:
            if stamp[r] != checks:
                stamp[r], own[r] = checks, 0
            own[r] += 1
            singles += 1  # viz: put
        elif kind == 2:
            groups += 1  # viz: group
        elif kind == 3:
            checks += 1
            groups, singles = 0, 0
        elif kind == 4:
            mine = own[r] if stamp[r] == checks else 0
            answers.append(mine + groups)  # viz: ask
        else:
            answers.append(singles + groups * m)  # viz: room
    return answers


def main():
    data = iter(sys.stdin.read().split())
    m, q = int(next(data)), int(next(data))
    ops = []
    for _ in range(q):
        kind = int(next(data))
        ops.append((kind, int(next(data)) if kind in (1, 4) else 0))
    print(*cloak_room(m, q, ops), sep="\n")


main()
