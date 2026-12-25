import sys


def best_key(n, m, a):
    # Return (key, total) for the best key from 0 to m.
    gain = []
    for bit in range(30):
        ones = sum(v >> bit & 1 for v in a)
        gain.append((n - 2 * ones) << bit)
    base = sum(a)
    free = sum(1 << b for b in range(30) if gain[b] > 0)
    x = min(free, m)
    return x, sum(v ^ x for v in a)
    key, best = m, base + sum(gain[b] for b in range(30) if m >> b & 1)
    for drop in range(30):
        if not m >> drop & 1:
            continue
        x = (m >> (drop + 1)) << (drop + 1)
        for b in range(drop):
            if gain[b] > 0:
                x |= 1 << b
        total = base + sum(gain[b] for b in range(30) if x >> b & 1)
        if total > best or (total == best and x < key):  # viz: try
            key, best = x, total
    return key, best


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(*best_key(n, m, a))


main()
