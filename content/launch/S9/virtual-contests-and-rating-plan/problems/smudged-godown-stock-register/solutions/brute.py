import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    seen = [int(x) for x in data[1:]]
    best = -1
    for mask in range(1 << n):
        count, total = 0, 0
        for i in range(n):
            count += 1 if mask >> i & 1 else -1
            if count < 0 or (seen[i] != -1 and seen[i] != count):
                break
            total += count
        else:
            best = max(best, total)
    print(best)


main()
