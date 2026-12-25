import sys


def fewest_counters(c, s, e, g):
    n = len(s)
    starts = sorted(range(n), key=lambda i: s[i])
    ends = sorted(range(n), key=lambda i: e[i])
    taken = [False] * n
    recent = [[] for _ in range(n + 1)]
    freed = washed = common = counters = 0
    for i in starts:
        while freed < n and e[ends[freed]] <= s[i]:
            recent[g[ends[freed]]].append(freed)
            freed += 1
        while washed < n and e[ends[washed]] + c <= s[i]:
            if not taken[washed]:
                common += 1
            washed += 1
        own = recent[g[i]]
        while own and own[0] < washed:
            own.pop(0)
        if own:
            taken[own.pop(0)] = True  # viz: own
        elif common:
            common -= 1  # viz: washed
        else:
            counters += 1  # viz: fresh
    return counters


def main():
    data = list(map(int, sys.stdin.read().split()))
    c = data[1]
    print(fewest_counters(c, data[2::3], data[3::3], data[4::3]))


main()
