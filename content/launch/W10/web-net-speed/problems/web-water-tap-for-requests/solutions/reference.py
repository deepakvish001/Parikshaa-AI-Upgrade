import sys
from fractions import Fraction


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    out = []
    for _ in range(int(rows[0])):
        b, r, s, q = map(int, rows[at].split())
        at += 1
        speed = Fraction(r, s)
        # the second (a fraction) in which the bucket of a client is full again
        full_at = {}
        for _ in range(q):
            word, client, price = rows[at].split()
            at += 1
            now, cost = int(word), int(price)
            if cost > b:
                full_at.setdefault(client, Fraction(now))
                out.append("never")
                continue
            ready = max(full_at.get(client, Fraction(now)), now)
            # after paying, the bucket is full cost / speed seconds later; it may be at most b / speed away
            after = ready + cost / speed
            wait = after - b / speed - now
            if wait <= 0:
                full_at[client] = after
                out.append("ok")
            else:
                whole = -((-wait.numerator) // wait.denominator)
                out.append("429 %d" % whole)
    print("\n".join(out))


main()
