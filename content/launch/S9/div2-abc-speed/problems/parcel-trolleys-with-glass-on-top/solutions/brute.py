import sys


def main():
    data = sys.stdin.read().split()
    n, W, c = int(data[0]), int(data[1]), int(data[2])
    weight = [int(x) for x in data[3:3 + n]]
    glass = data[3 + n]
    best = [0] + [10**9] * n
    for end in range(1, n + 1):
        total = 0
        for start in range(end, 0, -1):
            total += weight[start - 1]
            if total > W or end - start + 1 > c:
                break
            if start < end and glass[start - 1] == "1":
                break
            best[end] = min(best[end], best[start - 1] + 1)
    print(best[n] if best[n] < 10**9 else -1)


main()
