import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    w, s, v = data[1::3], data[2::3], data[3::3]
    best = {0: (0, 0)}
    for i in sorted(range(n), key=lambda i: w[i] + s[i]):
        for weight, (cheer, used) in list(best.items()):
            if weight <= s[i]:
                new = (cheer + v[i], used | 1 << i)
                if new[0] > best.get(weight + w[i], (-1, 0))[0]:
                    best[weight + w[i]] = new
    cheer, used = max(best.values())
    rest = [v[i] for i in range(n) if not used >> i & 1]
    print(cheer + max(rest, default=0))


main()
