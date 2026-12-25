import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    a, asks = data[2:2 + n], data[2 + n:]
    answer = []
    for t in asks:
        low, high = 0, 2 * 10**12
        while low < high:
            mid = (low + high + 1) // 2
            if sum(mid - v for v in a if v < mid) < t:
                low = mid
            else:
                high = mid - 1
        turn = t - sum(low - v for v in a if v < low)
        for i in range(n):
            if a[i] <= low:
                turn -= 1
                if turn == 0:
                    answer.append(i + 1)
                    break
    print(*answer)


main()
