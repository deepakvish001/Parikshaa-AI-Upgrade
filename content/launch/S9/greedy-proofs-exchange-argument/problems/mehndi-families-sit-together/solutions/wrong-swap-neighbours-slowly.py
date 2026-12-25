import sys
from functools import cmp_to_key


def least_grumble(f, t, w):
    # guest i: family f[i], minutes t[i], points per minute w[i]. Return the smallest total.
    family = {}
    for i in range(len(f)):
        family.setdefault(f[i], []).append(i)
    blocks = []
    for members in family.values():
        members.sort(key=cmp_to_key(lambda a, b: t[a] * w[b] - t[b] * w[a]))
        blocks.append((sum(t[i] for i in members), sum(w[i] for i in members), members))
    for end in range(len(blocks) - 1, 0, -1):
        for k in range(end):
            if blocks[k][0] * blocks[k + 1][1] > blocks[k + 1][0] * blocks[k][1]:
                blocks[k], blocks[k + 1] = blocks[k + 1], blocks[k]
    now, total = 0, 0
    for minutes, points, members in blocks:
        for i in members:  # viz: family
            now += t[i]
            total += w[i] * now  # viz: guest
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_grumble(data[1::3], data[2::3], data[3::3]))


main()
