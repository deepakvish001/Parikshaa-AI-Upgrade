import sys


def leaving_order(c, a):
    # Return the smallest order as a list.
    from collections import deque
    n = len(a)
    stack = []
    window = deque()
    gone = []
    i = 0
    seen = 0
    while len(gone) < n:
        end = min(n, i + c - len(stack))
        while seen < end:
            while window and a[window[-1]] > a[seen]:
                window.pop()
            window.append(seen)
            seen += 1
        low = n + 1
        for k in range(i, end):
            if a[k] < low:
                low = a[k]
        while window and window[0] < i:
            window.popleft()
        if stack and (not window or stack[-1] < a[window[0]]):
            gone.append(stack.pop())  # viz: top
        else:
            j = window.popleft()
            stack.extend(a[i:j])
            gone.append(a[j])  # viz: line
            i = j + 1
    return gone


def main():
    data = sys.stdin.read().split()
    c = int(data[1])
    a = [int(x) for x in data[2:]]
    print(*leaving_order(c, a))


main()
