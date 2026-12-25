import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, k = data[0], data[1], data[2]
    pieces = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    level = [i for i in range(n) if pieces[i][0] == 0]
    seen = set(level)
    count = 1
    while level:
        if any(pieces[i][1] >= L for i in level):
            print(count)
            return
        following = []
        for i in level:
            a, b = pieces[i]
            for j in range(n):
                c, d = pieces[j]
                if j not in seen and d > b and min(b, d) - max(a, c) >= k:
                    seen.add(j)
                    following.append(j)
        level = following
        count += 1
    print(-1)


main()
