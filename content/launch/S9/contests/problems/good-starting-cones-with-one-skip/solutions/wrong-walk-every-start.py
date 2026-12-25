import sys


def good_starts(n, a):
    good = 0
    for s in range(n):
        stamina, smallest, failed, lowest = 0, 10**18, False, 0
        for k in range(n):
            x = a[(s + k) % n]
            if not failed:
                smallest = min(smallest, x)
            stamina += x
            lowest = min(lowest, stamina)
            if stamina < 0:
                failed = True
        good += not failed or lowest >= smallest
    return good
    total = [0] * (2 * n + 1)
    for i in range(2 * n):
        total[i + 1] = total[i] + a[i % n]
    low = [10**18] * (2 * n + 1)
    stack = [2 * n]
    window = deque()
    good = 0
    for s in range(2 * n - 1, -1, -1):
        smallest = a[s % n]
        while stack and total[stack[-1]] >= total[s]:
            smallest = min(smallest, low[stack.pop()])
        low[s] = smallest
        fail = stack[-1] if stack else 2 * n + 1
        stack.append(s)
        while window and total[window[-1]] >= total[s + 1]:
            window.pop()
        window.append(s + 1)
        if s < n:
            while window[0] > s + n:
                window.popleft()
            lowest = total[window[0]] - total[s]
            good += fail > s + n or lowest >= smallest  # viz: start
    return good


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(good_starts(data[0], data[1:]))


from collections import deque

main()
