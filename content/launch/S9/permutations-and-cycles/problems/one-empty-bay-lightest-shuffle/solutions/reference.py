import sys


def least_effort(n, p, w):
    # p[i] is the label (0 = empty shelf) and w[i] the weight, for i = 1..n.
    used = [False] * (n + 1)
    for i in range(1, n + 1):
        used[p[i]] = True
    goal = used.index(False, 1)
    done = [False] * (n + 1)
    total = 0
    at = goal
    done[at] = True
    while p[at] != 0:
        total += w[at]
        at = p[at]
        done[at] = True
    for start in range(1, n + 1):
        if done[start] or p[start] == start:
            continue
        at, light = start, 10**9
        while not done[at]:
            done[at] = True
            total += w[at]  # viz: carry
            light = min(light, w[at])
            at = p[at]
        total += light  # viz: extra
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [0] + [int(x) for x in data[1:n + 1]]
    w = [0] + [int(x) for x in data[n + 1:2 * n + 1]]
    print(least_effort(n, p, w))


main()
