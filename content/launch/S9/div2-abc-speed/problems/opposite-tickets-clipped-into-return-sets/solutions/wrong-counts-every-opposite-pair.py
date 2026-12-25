import sys


def return_sets(n, frm, to):
    # Ticket i goes from frm[i] to to[i]. Return the largest number of return sets.
    waiting = {}
    sets = 0
    for i in range(n):
        key = (frm[i], to[i])
        sets += waiting.get((to[i], frm[i]), 0)
        waiting[key] = waiting.get(key, 0) + 1
    return sets
    for i in range(n):
        back = (to[i], frm[i])
        if waiting.get(back, 0) > 0:
            waiting[back] -= 1
            sets += 1  # viz: clip
        else:
            key = (frm[i], to[i])
            waiting[key] = waiting.get(key, 0) + 1  # viz: wait
    return sets


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(return_sets(n, data[1::2], data[2::2]))


main()
