import sys


def main():
    data = sys.stdin.read().split()
    n, k, row = int(data[0]), int(data[1]), data[2]
    seen = {row}
    layer = [row]
    steps = 0
    while layer:
        for s in layer:
            if all(s[i] != s[i + 1] for i in range(n - 1)):
                print(steps)
                return
        nxt = []
        for s in layer:
            for i in range(n - k):
                if s[i] != s[i + k]:
                    t = list(s)
                    t[i], t[i + k] = t[i + k], t[i]
                    t = "".join(t)
                    if t not in seen:
                        seen.add(t)
                        nxt.append(t)
        layer = nxt
        steps += 1
    print(-1)


main()
