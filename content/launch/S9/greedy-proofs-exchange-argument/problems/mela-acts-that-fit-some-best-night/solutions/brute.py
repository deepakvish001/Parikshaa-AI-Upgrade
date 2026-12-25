import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    acts = [(data[2 * i + 1], data[2 * i + 2]) for i in range(n)]
    best, sets = 0, []
    for mask in range(1, 1 << n):
        chosen = [i for i in range(n) if mask >> i & 1]
        if len(chosen) < best:
            continue
        spans = sorted(acts[i] for i in chosen)
        if any(a[1] > b[0] for a, b in zip(spans, spans[1:])):
            continue
        if len(chosen) > best:
            best, sets = len(chosen), []
        sets.append(set(chosen))
    print(best, len(set.union(*sets)), len(set.intersection(*sets)))


main()
