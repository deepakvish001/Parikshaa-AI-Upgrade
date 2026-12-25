import sys


def best_cheer(w, s, v):
    top = max(s) + max(w)
    low = -10**12
    free = [low] * (top + 1)
    braced = [low] * (top + 1)
    free[0] = 0
    for i in sorted(range(len(w)), key=lambda i: w[i] + s[i]):
        heavy, can, cheer = w[i], s[i], v[i]
        span = min(can, top - heavy) + 1
        next_braced = [max(b, f + cheer) for b, f in zip(braced, free)]
        next_free = free[:]
        next_braced[heavy:heavy + span] = map(max, next_braced[heavy:heavy + span], [b + cheer for b in braced[:span]])
        next_free[heavy:heavy + span] = map(max, next_free[heavy:heavy + span], [f + cheer for f in free[:span]])
        free, braced = next_free, next_braced  # viz: boy
    return max(braced)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_cheer(data[1::3], data[2::3], data[3::3]))


main()
