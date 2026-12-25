import sys


def count_stretches(n, k, w, a):
    # Return the number of clean stretches.
    have = [0] * k
    size = sum(w)
    found = 0
    for i, kind in enumerate(a):
        have[kind - 1] += 1
        if i >= size:
            have[a[i - size] - 1] -= 1
        found += have == w
    return found
    seen = {tuple(have): 1}
    total = 0
    for kind in a:
        have[kind - 1] += 1
        full = have[0] // w[0]
        key = tuple(have[j] - full * w[j] for j in range(k))
        total += seen.get(key, 0)  # viz: look
        seen[key] = seen.get(key, 0) + 1
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + k]]
    a = [int(x) for x in data[2 + k:]]
    print(count_stretches(n, k, w, a))


main()
