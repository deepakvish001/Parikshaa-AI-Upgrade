import sys


def link(left, right, x, y):
    if left[x]:
        right[x] = y
    else:
        left[x] = y


from collections import deque


def run_yard(n, k, at, q, cmds):
    # at[i] is the track of wagon i + 1; cmds is a list of (type, a, b). Return the answers of type 3.
    lines = [deque() for _ in range(k + 1)]
    flag = [False] * (k + 1)
    for wagon, t in enumerate(at, 1):
        lines[t].append(wagon)
    out = []
    for kind, a, b in cmds:
        if kind == 1:
            lines[b].extend(lines[a])
            lines[a].clear()
        elif kind == 2:
            flag[a] = not flag[a]
        elif lines[a]:
            out.append(lines[a].pop() if flag[a] else lines[a].popleft())
        else:
            out.append(0)
    return out
    one = [0] * (n + 1)
    two = [0] * (n + 1)
    front = [0] * (k + 1)
    back = [0] * (k + 1)
    for wagon, t in enumerate(at, 1):
        if front[t]:
            link(one, two, back[t], wagon)
            link(one, two, wagon, back[t])
        else:
            front[t] = wagon
        back[t] = wagon
    answers = []
    for kind, a, b in cmds:
        if kind == 1:
            if front[a]:
                if front[b]:
                    link(one, two, back[b], front[a])  # viz: couple
                    link(one, two, front[a], back[b])
                else:
                    front[b] = front[a]
                back[b] = back[a]
                front[a] = back[a] = 0
        elif kind == 2:
            front[a], back[a] = back[a], front[a]  # viz: turn
        else:
            x = front[a]
            answers.append(x)  # viz: send
            if x:
                y = one[x] or two[x]
                if y:
                    if one[y] == x:
                        one[y] = 0
                    else:
                        two[y] = 0
                else:
                    back[a] = 0
                front[a] = y
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, k, q = next(data), next(data), next(data)
    at = [next(data) for _ in range(n)]
    cmds = []
    for _ in range(q):
        kind, a = next(data), next(data)
        cmds.append((kind, a, next(data) if kind == 1 else 0))
    print(*run_yard(n, k, at, q, cmds), sep="\n")


main()
