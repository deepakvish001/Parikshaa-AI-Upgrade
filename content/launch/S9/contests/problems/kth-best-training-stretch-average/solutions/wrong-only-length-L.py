import sys


def main():
    data = sys.stdin.read().split()
    n, L, k = int(data[0]), int(data[1]), int(data[2])
    score = [int(x) for x in data[3:3 + n]]
    every = [sum(score[:L])]
    for i in range(L, n):
        every.append(every[-1] + score[i] - score[i - L])
    every.sort(reverse=True)
    print("%.9f" % (every[min(k, len(every)) - 1] / L))


main()
