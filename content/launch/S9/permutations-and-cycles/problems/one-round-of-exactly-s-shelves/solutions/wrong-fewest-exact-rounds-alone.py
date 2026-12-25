import sys


def fewest_swaps(n, s, p):
    # p[i] is the tag of shelf i, 1-indexed. Return the fewest swaps.
    seen = [False] * (n + 1)
    copies = [0] * (n + 1)
    lengths = []
    for start in range(1, n + 1):
        if seen[start]:
            continue
        length = 0
        at = start
        while not seen[at]:
            seen[at] = True
            length += 1  # viz: walk
            at = p[at]
        copies[length] += 1
        lengths.append(length)
    lengths.sort(reverse=True)
    total = 0
    m = 0
    while total < s:
        total += lengths[m]
        m += 1
    big = n + 1
    least = [0] + [big] * s
    for length in range(1, s + 1):
        left = copies[length]
        pack = 1
        while left:
            take = min(pack, left)
            left -= take
            pack *= 2
            weight = take * length
            if weight <= s:
                least[weight:] = [a if a <= b + take else b + take for a, b in zip(least[weight:], least)]
    return least[s] - 1 if least[s] <= n else m


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, s = d[0], d[1]
    print(fewest_swaps(n, s, [0] + d[2:n + 2]))


main()
