import sys


def main():
    data = sys.stdin.read().split()
    n, L, k = int(data[0]), int(data[1]), int(data[2])
    score = [int(x) for x in data[3:3 + n]]
    every = set()
    for i in range(min(n, 2000)):
        total = 0
        for j in range(i, min(n, 2000)):
            total += score[j]
            if j - i + 1 >= L:
                every.add(total / (j - i + 1))
    every = sorted(every, reverse=True)
    print("%.9f" % every[min(k, len(every)) - 1])


main()
