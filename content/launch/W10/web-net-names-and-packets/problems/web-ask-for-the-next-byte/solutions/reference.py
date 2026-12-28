import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, first = data[0], data[1]
    parts = [(max(data[i], first), data[i] + data[i + 1]) for i in range(2, 2 + 2 * n, 2)]
    marks = sorted({first} | {x for a, b in parts if a < b for x in (a, b)})
    place = {x: i for i, x in enumerate(marks)}
    # free[i]: the first piece from i on that nobody has brought yet
    free = list(range(len(marks) + 1))

    def look(i):
        while free[i] != i:
            free[i] = free[free[i]]
            i = free[i]
        return i

    have = 0
    out = []
    for a, b in parts:
        if a < b:
            stop = place[b]
            i = look(place[a])
            while i < stop:
                have += marks[i + 1] - marks[i]
                free[i] = i + 1
                i = look(i)
        wanted = marks[look(0)]
        out.append("%d %d" % (wanted, have - (wanted - first)))
    print("\n".join(out))


main()
