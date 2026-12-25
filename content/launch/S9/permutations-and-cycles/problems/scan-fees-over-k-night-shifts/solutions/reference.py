import sys


def total_fees(n, k, p, f):
    # p[i] and f[i] are given for i = 1..n. Return a list of n totals.
    answer = [0] * (n + 1)
    done = [False] * (n + 1)
    for start in range(1, n + 1):
        if done[start]:
            continue
        ring = []
        at = start
        while not done[at]:
            done[at] = True
            ring.append(at)
            at = p[at]
        size = len(ring)
        pre = [0]
        for shelf in ring + ring:
            pre.append(pre[-1] + f[shelf])
        rounds, rest = divmod(k, size)
        for i in range(size):
            answer[ring[i]] = rounds * pre[size] + pre[i + 1 + rest] - pre[i + 1]  # viz: fee
    return answer[1:]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    p = [0] + [int(x) for x in data[2:n + 2]]
    f = [0] + [int(x) for x in data[n + 2:2 * n + 2]]
    print(*total_fees(n, k, p, f))


main()
