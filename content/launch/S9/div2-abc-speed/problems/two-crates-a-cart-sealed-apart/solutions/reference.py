import sys


def fewest_carts(W, w, sealed):
    # Return the smallest number of carts.
    p = sorted(x for x, s in zip(w, sealed) if not s)
    q = sorted(x for x, s in zip(w, sealed) if s)
    pl, ql = 0, 0
    carts = 0
    while pl < len(p) or ql < len(q):
        carts += 1
        if ql < len(q) and (pl >= len(p) or q[-1] >= p[-1]):
            x = q.pop()  # viz: sealed
            if pl < len(p) and x + p[pl] <= W:
                pl += 1
        else:
            x = p.pop()  # viz: normal
            if ql < len(q) and x + q[ql] <= W:
                ql += 1
            elif pl < len(p) and x + p[pl] <= W:
                pl += 1
    return carts


def main():
    data = sys.stdin.read().split()
    n, W = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    sealed = [int(x) for x in data[2 + n:]]
    print(fewest_carts(W, w, sealed))


main()
