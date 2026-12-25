import sys
import heapq


def smallest_delay(tests, money):
    order = sorted(tests)

    def fits(x):
        heap = []
        time = spent = 0
        for d, p, q, c in order:
            time += p
            heapq.heappush(heap, [c, p - q])
            while time > d + x:
                if not heap:
                    return False
                top = heap[0]
                cut = min(top[1], time - d - x)
                time -= cut
                spent += cut * top[0]
                top[1] -= cut
                if top[1] == 0:
                    heapq.heappop(heap)
            if spent > money:
                return False
        return True

    x = 0
    while not fits(x):
        x += 1
    return x
    low, high = 0, 0
    while low < high:
        mid = (low + high) // 2
        ok = fits(mid)
        if ok:  # viz: try
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = sys.stdin.read().split()
    n, money = int(data[0]), int(data[1])
    tests = [tuple(int(v) for v in data[2 + 4 * i:6 + 4 * i]) for i in range(n)]
    print(smallest_delay(tests, money))


main()
