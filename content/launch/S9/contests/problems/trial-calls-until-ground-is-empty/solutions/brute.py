import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    who = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
    mod = 998244353
    takes = []
    for x, y in who:
        mask = 0
        for j, (a, b) in enumerate(who):
            if a <= x and b <= y:
                mask |= 1 << j
        takes.append(mask)
    value = [0] * (1 << n)
    for here in range(1, 1 << n):
        total, count = 0, 0
        for i in range(n):
            if here >> i & 1:
                count += 1
                total += 1 + value[here & ~takes[i]]
        value[here] = total * pow(count, mod - 2, mod) % mod
    print(value[-1])


main()
