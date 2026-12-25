import sys


def free_slots(parcels, queries):
    # parcels is a list of (l, r), queries a list of (a, b). Return a list of answers.
    starts, ends, before = [], [], []
    total = 0
    for l, r in sorted(parcels):
        if starts and l <= ends[-1] + 1:
            total += max(0, r - ends[-1])
            ends[-1] = max(ends[-1], r)  # viz: merge
        else:
            starts.append(l)
            ends.append(r)
            before.append(total)
            total += r - l + 1

    def covered(x):
        i = bisect.bisect_right(starts, x) - 1
        if i < 0:
            return 0
        return before[i] + min(x, ends[i]) - starts[i] + 1

    answers = []
    for a, b in queries:
        used = 0
        for l, r in zip(starts, ends):
            used += max(0, min(r, b) - max(l, a) + 1)
        answers.append(b - a + 1 - used)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    parcels = [(data[i], data[i + 1]) for i in range(2, 2 * n + 2, 2)]
    queries = [(data[i], data[i + 1]) for i in range(2 * n + 2, len(data), 2)]
    print(*free_slots(parcels, queries), sep="\n")


import bisect

main()
