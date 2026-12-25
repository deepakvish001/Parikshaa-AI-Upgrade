import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    bed = d[2:2 + n]
    want = [bed[b - 1] for b in d[2 + n:2 + n + k]]
    swaps = 0
    for t in want:
        if bed[t - 1] != t:
            i = 0
            while bed[i] != t:
                i += 1
            bed[i], bed[t - 1] = bed[t - 1], bed[i]
            swaps += 1
    print(swaps)


main()
