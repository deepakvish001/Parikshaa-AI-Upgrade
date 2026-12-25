import sys


def best_spells(a, K):
    mod = 1000000007
    size = 30 * (len(a) + 1) + 2
    zero = [0] * size
    one = [0] * size
    top = [-1] * size
    many = [0] * size
    used = 2

    def add(value, count, ways):
        nonlocal used
        node = 1
        for bit in range(29, -1, -1):
            side = one if value >> bit & 1 else zero
            if not side[node]:
                side[node] = used
                used += 1
            node = side[node]
            if count > top[node]:
                top[node] = count
                many[node] = ways
            elif count == top[node]:
                many[node] = (many[node] + ways) % mod

    spell, cuts = 0, 0
    for x in a:
        spell ^= x
        if spell >= K:
            cuts, spell = cuts + 1, 0
    return (cuts, 1) if cuts else (0, 0)
    add(0, 0, 1)
    prefix = 0
    count, ways = 0, 0
    for i, x in enumerate(a):
        prefix ^= x
        best, total = -1, 0
        node = 1
        for bit in range(29, -1, -1):
            p = prefix >> bit & 1
            if K >> bit & 1:
                node = zero[node] if p else one[node]
            else:
                whole = zero[node] if p else one[node]
                if whole:
                    if top[whole] > best:
                        best, total = top[whole], many[whole]
                    elif top[whole] == best:
                        total += many[whole]
                node = one[node] if p else zero[node]
            if not node:
                break
        if node:
            if top[node] > best:
                best, total = top[node], many[node]
            elif top[node] == best:
                total += many[node]
        if best >= 0:
            count, ways = best + 1, total % mod  # viz: take
            add(prefix, count, ways)
        else:
            count, ways = 0, 0  # viz: none
    return count, ways


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_spells(data[2:], data[1]))


main()
