import sys


def twice_shortest_time(n, d, x, flag):
    # Students are x[0..n-1] in line order; flag[i] is 1 for a flag bearer. Return 2*T, or -1.
    b = [x[i] - i * d for i in range(n)]
    answer = 0
    for j in range(n):
        for i in range(j):
            if b[i] > b[j]:
                if flag[i] and flag[j]:
                    return -1
                gap = b[i] - b[j]
                if flag[i] or flag[j]:
                    gap *= 2
                if gap > answer:
                    answer = gap
    return answer


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    flag = [int(c) for c in data[2 + n]]
    print(twice_shortest_time(n, d, x, flag))


main()
