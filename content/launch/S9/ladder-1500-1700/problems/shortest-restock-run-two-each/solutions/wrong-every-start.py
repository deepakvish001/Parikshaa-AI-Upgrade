import sys


def main():
    data = sys.stdin.read().split()
    n, need = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    kinds = [b for b in range(20) if need >> b & 1]
    best = (10**9, -1)
    for start in range(n):
        seen = [0] * 20
        for end in range(start, n):
            for b in kinds:
                seen[b] += a[end] >> b & 1
            if all(seen[b] >= 2 for b in kinds):
                best = min(best, (end - start + 1, start + 1))
                break
    if best[1] < 0:
        print(-1, -1)
    else:
        print(best[1], best[0])


main()
