import sys


def main():
    S, k, M = map(int, sys.stdin.read().split())
    g = min(M, S)
    while g >= 1:
        if S % g == 0:
            packs, room = S // g, M // g
            if k <= packs <= k * room:
                sizes = []
                left = packs
                for i in range(k):
                    take = min(room, left - (k - i - 1))
                    sizes.append(take * g)
                    left -= take
                print(g)
                print(*sizes)
                return
        g -= 1
    print(-1)


main()
