import sys


def split_tokens(S, k, M):
    # Return (g, sizes), or None when no split exists.
    best = 0
    d = 1
    while d * d <= S:
        if S % d == 0:
            for g in (d, S // d):
                if g > best and k <= S // g and g <= M and S <= k * M:  # viz: try
                    best = g
        d += 1
    if best == 0:
        return None
    base, extra = divmod(S // best, k)
    return best, [(base + (1 if i < extra else 0)) * best for i in range(k)]


def main():
    S, k, M = map(int, sys.stdin.read().split())
    answer = split_tokens(S, k, M)
    if answer is None:
        print(-1)
    else:
        print(answer[0])
        print(*answer[1])


main()
