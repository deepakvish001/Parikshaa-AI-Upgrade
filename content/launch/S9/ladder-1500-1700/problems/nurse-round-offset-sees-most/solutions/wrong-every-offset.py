import sys


def best_offset(n, P, l, r):
    # Patient i is awake from l[i] to r[i]; rounds are at x, x+P, ... Return (met, count of x).
    scores = []
    for x in range(P):
        met = 0
        for i in range(n):
            if (x - l[i]) % P <= r[i] - l[i]:
                met += 1
        scores.append(met)
    top = max(scores)
    return top, scores.count(top)
    events = []
    always = 0
    for i in range(n):
        if r[i] - l[i] + 1 >= P:
            always += 1
            continue
        a, b = l[i] % P, r[i] % P
        if a <= b:
            events.append((a, 1))
            events.append((b + 1, -1))
        else:
            events.append((0, 1))
            events.append((b + 1, -1))
            events.append((a, 1))
            events.append((P, -1))
    events.sort()
    events.append((P, 0))
    best, ways = -1, 0
    cur, last = always, 0
    for k, (at, change) in enumerate(events):
        if at > last:
            if cur > best:
                best, ways = cur, at - last
            elif cur == best:
                ways += at - last
            last = at
        cur += change  # viz: end
    return best, ways


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, P = data[0], data[1]
    l = data[2:2 * n + 2:2]
    r = data[3:2 * n + 3:2]
    print(*best_offset(n, P, l, r))


main()
