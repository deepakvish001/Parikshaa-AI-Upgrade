import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    good = 0
    for start in range(n):
        order = [(start + k) % n for k in range(n)]
        found = False
        for jump in range(-1, n):
            stamina, ok = 0, True
            for i in order:
                if i != jump:
                    stamina += a[i]
                    if stamina < 0:
                        ok = False
                        break
            if ok:
                found = True
                break
        good += found
    print(good)


main()
