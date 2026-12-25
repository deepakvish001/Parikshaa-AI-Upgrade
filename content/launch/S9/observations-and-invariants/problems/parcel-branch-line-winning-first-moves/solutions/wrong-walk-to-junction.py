import sys


def winning_moves(n, p, a):
    # p[v] is the next station of v (v = 2..n), a[v] its parcels; index 0 is unused. Return the count.
    odd = [0] * (n + 1)
    mix = 0
    for v in range(2, n + 1):
        at = v
        while at != 1:
            at = p[at]
            odd[v] ^= 1
        if odd[v]:
            mix ^= a[v]
    moves = 0
    for v in range(2, n + 1):
        if odd[v]:
            send = a[v] - (a[v] ^ mix)
        else:
            send = (a[p[v]] ^ mix) - a[p[v]]
        if 1 <= send <= a[v]:  # viz: count
            moves += 1
    return moves


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    p = [0, 0] + data[1:n]
    a = [0] + data[n:2 * n]
    print(winning_moves(n, p, a))


main()
