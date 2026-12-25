import sys


def can_finish(n, p, ms):
    # p[i] is given for i = 1..n (0 = smudged). Return 1 or 0 for each m.
    used = [False] * (n + 1)
    for i in range(1, n + 1):
        used[p[i]] = True
    done = [False] * (n + 1)
    for head in range(1, n + 1):
        if not used[head]:
            at = head
            while at:
                done[at] = True
                at = p[at]
    closed = 0
    for start in range(1, n + 1):
        if done[start]:
            continue
        at = start
        while not done[at]:
            done[at] = True
            at = p[at]  # viz: ring
        closed += 1
    holes = p[1:].count(0)
    least = n - closed - holes
    answer = []
    for m in ms:
        ok = m >= least and (holes >= 2 or (m - least) % 2 == 0)
        answer.append(1 if ok else 0)  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [0] + [int(x) for x in data[2:n + 2]]
    ms = [int(x) for x in data[n + 2:]]
    print(*can_finish(n, p, ms))


main()
