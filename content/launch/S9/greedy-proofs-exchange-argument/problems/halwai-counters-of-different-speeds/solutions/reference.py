import sys


def least_waiting(v, t):
    places = [(x, x) for x in v]
    heapq.heapify(places)
    total = 0
    for kilos in sorted(t, reverse=True):
        price, speed = places[0]
        total += price * kilos  # viz: order
        heapq.heapreplace(places, (price + speed, speed))
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[0]
    print(least_waiting(data[2:2 + m], data[2 + m:]))


import heapq

main()
