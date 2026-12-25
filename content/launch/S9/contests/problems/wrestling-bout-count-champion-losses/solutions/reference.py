import sys


def champion_losses(n, k, m):
    # n wrestlers, k losses put one out, m bouts. Return the champion's losses or -1.
    out_losses = (n - 1) * k  # viz: out
    lost = m - out_losses  # viz: rest
    if 0 <= lost < k:  # viz: check
        return lost
    return -1


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, k, m = (int(x) for x in data[3 * i + 1 : 3 * i + 4])
        print(champion_losses(n, k, m))


main()
