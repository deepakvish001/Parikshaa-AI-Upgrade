import sys


def main():
    import heapq
    data = list(map(int, sys.stdin.read().split()))
    m = data[0]
    v, t = data[2:2 + m], sorted(data[2 + m:])
    busy = [0] * m
    total = 0
    for kilos in t:
        j = min(range(m), key=lambda j: busy[j] + v[j] * kilos) if m <= 50 else 0
        busy[j] += v[j] * kilos
        total += busy[j]
    print(total)


main()
