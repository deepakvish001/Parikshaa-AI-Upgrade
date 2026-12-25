import sys


def plan_round(n, d):
    if d < n - 1 or d > n * (n - 1) // 2:
        return []
    extra = d - (n - 1)
    order = [1]
    low, high = 2, n
    at_left = True
    while low <= high:
        left = [x for x in range(2, n + 1) if low <= x <= high]
        size = len(left)
        if extra >= size - 1:
            extra -= size - 1
            order.append(high if at_left else low)  # viz: jump
            if at_left:
                high -= 1
            else:
                low += 1
            at_left = not at_left
            continue
        straight = size - extra - 1
        if at_left:
            tail = list(range(low, low + straight)) + list(range(high, low + straight - 1, -1))
        else:
            tail = list(range(high, high - straight, -1)) + list(range(low, high - straight + 1))
        order.extend(tail)  # viz: tail
        break
    return order


def main():
    n, d = map(int, sys.stdin.read().split())
    order = plan_round(n, d)
    print(*order) if order else print(-1)


main()
