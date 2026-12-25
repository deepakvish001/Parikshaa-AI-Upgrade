import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    acts = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    base = 2 + 2 * n
    breaks = [(data[base + 2 * i], data[base + 1 + 2 * i]) for i in range(m)]
    top = max(r for _, r in acts)
    free = [t for t in range(1, top + 1) if not any(a <= t <= b for a, b in breaks)]
    masks = set()
    for t in free:
        mask = 0
        for i, (l, r) in enumerate(acts):
            if l <= t <= r:
                mask |= 1 << i
        masks.add(mask)
    full = (1 << n) - 1
    level = {0}
    for photos in range(1, n + 1):
        level = {x | y for x in level for y in masks}
        if full in level:
            print(photos)
            return
    print(-1)


main()
