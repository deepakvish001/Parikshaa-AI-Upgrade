import sys


def main():
    a, b, s, c = map(int, sys.stdin.read().split())
    mod = 1000000007
    states = {(0, s): 1}
    for _ in range(a + b):
        nxt = {}
        for (up, notes), ways in states.items():
            down = _ - up
            if up < a and notes < c:
                key = (up + 1, notes + 1)
                nxt[key] = (nxt.get(key, 0) + ways) % mod
            if down < b and notes > 0:
                key = (up, notes - 1)
                nxt[key] = (nxt.get(key, 0) + ways) % mod
        states = nxt
    print(sum(states.values()) % mod)


main()
