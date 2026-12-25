import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    seen = {s}
    layer = [s]
    moves = 0
    while layer:
        if t in seen:
            print(moves)
            return
        nxt = []
        for state in layer:
            for i, c in enumerate(state):
                if c == ".":
                    continue
                for j in (i - 2, i + 2):
                    if 0 <= j < len(state) and state[j] == ".":
                        row = list(state)
                        row[i], row[j] = ".", c
                        new = "".join(row)
                        if new not in seen:
                            seen.add(new)
                            nxt.append(new)
        layer = nxt
        moves += 1
    print(-1)


main()
