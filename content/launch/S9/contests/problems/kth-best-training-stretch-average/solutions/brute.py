import sys


def main():
    data = sys.stdin.read().split()
    n, L, k = int(data[0]), int(data[1]), int(data[2])
    score = [int(x) for x in data[3:3 + n]]
    every = []
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += score[j]
            if j - i + 1 >= L:
                every.append(total / (j - i + 1))
    every.sort(reverse=True)
    print("%.9f" % every[k - 1])


main()
