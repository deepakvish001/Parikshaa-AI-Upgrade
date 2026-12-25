import sys


def visits(m, a, s, x, lo, hi):
    # Return how many t in [lo, hi] have (s + a*t) % m == x.
    g, rest = a, m
    while rest:
        g, rest = rest, g % rest
    need = (x - s) % m
    if need % g:
        return 0
    step = m // g
    first = need // g * pow(a // g, max(step - 2, 0), step) % step

    def upto(n):
        return 0 if n < first else (n - first) // step + 1

    return upto(hi) - upto(lo - 1)


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    counts = []
    for j in range(data[0]):
        counts.append(visits(*data[1 + 6 * j:7 + 6 * j]))  # viz: ask
    print("\n".join(map(str, counts)))


main()
