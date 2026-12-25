import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    best = {0: 0}
    for i in range(n):
        w, a, b = int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])
        new = dict(best)
        for used, total in best.items():
            for prize in (a, b):
                if not used >> prize & 1:
                    then = used | 1 << prize
                    if total + w > new.get(then, 0):
                        new[then] = total + w
        best = new
    print(max(best.values()))


main()
