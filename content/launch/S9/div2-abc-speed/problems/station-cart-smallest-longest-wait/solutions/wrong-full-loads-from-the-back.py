import sys


def smallest_wait(c, d, t):
    # Return the smallest possible longest wait.
    from collections import deque
    n = len(t)

    def possible(W):
        leave = [None] * (n + 1)
        leave[0] = -d
        best = deque()
        for j in range(1, n + 1):
            i = j - 1
            if leave[i] is not None and leave[i] + d <= t[i] + W:
                while best and leave[best[-1]] >= leave[i]:
                    best.pop()
                best.append(i)
            while best and (best[0] < j - c or t[j - 1] - t[best[0]] > W):
                best.popleft()
            if best:
                leave[j] = max(leave[best[0]] + d, t[j - 1])
        return leave[n] is not None

    free, worst, start = 0, 0, 0
    end = n % c or min(c, n)
    while start < n:
        go = max(free, t[end - 1])
        worst = max(worst, go - t[start])
        free = go + d
        start, end = end, end + c
    return worst
    low, high = 0, n * d
    while low < high:
        mid = (low + high) // 2
        if possible(mid):  # viz: guess
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = sys.stdin.read().split()
    c, d = int(data[1]), int(data[2])
    t = [int(x) for x in data[3:]]
    print(smallest_wait(c, d, t))


main()
