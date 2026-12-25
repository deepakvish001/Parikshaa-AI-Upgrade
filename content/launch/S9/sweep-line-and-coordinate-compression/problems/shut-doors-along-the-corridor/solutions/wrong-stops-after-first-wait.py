import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    L, n, q = data[:3]
    doors = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(n)]
    answer = []
    for s in data[3 + 3 * n:]:
        t, at = s, 0
        for p, a, b in doors:
            t += p - at
            at = p
            if a <= t < b:
                t = b
                t += L - at
                at = L
                break
        answer.append(t + L - at)
    print(*answer)


main()
