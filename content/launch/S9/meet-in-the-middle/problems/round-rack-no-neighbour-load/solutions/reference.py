import sys


# sorted sums of the valid sets of one arc, one list for each (first taken, last taken)
def arc_sums(w):
    groups = {(0, 0): [0], (1, 1): [w[0]]}
    for x in w[1:]:
        fresh = {}
        for (first, last), sums in groups.items():
            fresh.setdefault((first, 0), []).extend(sums)
            if not last:
                fresh.setdefault((first, 1), []).extend([s + x for s in sums])
        for sums in fresh.values():
            sums.sort()
        groups = fresh
    return groups


def best_load(n, w, c):
    half = n // 2
    left = arc_sums(w[:half])
    right = arc_sums(w[half:])
    best = 0
    for (lf, ll), a in left.items():
        for (rf, rl), b in right.items():
            if (ll and rf) or (rl and lf):
                continue  # viz: clash
            j = len(b) - 1
            for s in a:
                while j >= 0 and s + b[j] > c:
                    j -= 1
                if j < 0:
                    break
                if s + b[j] > best:
                    best = s + b[j]
            after = best  # viz: pair
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    print(best_load(n, data[2:], c))


main()
