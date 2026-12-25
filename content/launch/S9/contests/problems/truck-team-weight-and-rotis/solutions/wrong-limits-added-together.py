import sys


def best_strength(n, W, R, weight, rotis, strength):
    weight, rotis = [a + b for a, b in zip(weight, rotis)], [0] * n
    W, R = W + R, 0

    def groups(low, high):
        out = [(0, 0, 0)]
        for i in range(low, high):
            w, r, s = weight[i], rotis[i], strength[i]
            out += [(a + w, b + r, c + s) for a, b, c in out]
        return out

    left = sorted((g for g in groups(0, n // 2) if g[0] <= W and g[1] <= R), reverse=True)
    right = sorted(groups(n // 2, n))
    keys = sorted(g[1] for g in right)
    size = len(keys)
    tree = [0] * (size + 1)
    added = 0
    best = 0
    for w, r, s in left:
        room = W - w
        while added < size and right[added][0] <= room:
            i = bisect_left(keys, right[added][1]) + 1
            value = right[added][2]
            while i <= size:
                if tree[i] < value:
                    tree[i] = value
                i += i & -i
            added += 1
        i = bisect_right(keys, R - r)
        extra = 0
        while i > 0:
            if tree[i] > extra:
                extra = tree[i]
            i &= i - 1
        best = max(best, s + extra)  # viz: join
    return best


def main():
    data = sys.stdin.read().split()
    n, W, R = int(data[0]), int(data[1]), int(data[2])
    weight = [int(x) for x in data[3::3]]
    rotis = [int(x) for x in data[4::3]]
    strength = [int(x) for x in data[5::3]]
    print(best_strength(n, W, R, weight, rotis, strength))


from bisect import bisect_left, bisect_right
main()
