import sys


def main():
    data = sys.stdin.read().split()
    lot = sorted(int(x) for x in data[1:int(data[0]) + 1])
    best = []
    for i, x in enumerate(lot):
        longest = 0
        for j in range(i):
            if x % lot[j] == 0 and best[j] > longest:
                longest = best[j]
        best.append(longest + 1)
    print(max(best))


main()
