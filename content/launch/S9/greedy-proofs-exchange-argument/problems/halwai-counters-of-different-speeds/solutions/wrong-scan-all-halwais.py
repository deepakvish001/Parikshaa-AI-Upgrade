import sys


def least_waiting(v, t):
    places = [(x, x) for x in v]
    heapq.heapify(places)
    total = 0
    for kilos in sorted(t, reverse=True):
        j = 0
        for i in range(len(places)):
            if places[i][0] < places[j][0]:
                j = i
        price, speed = places[j]
        total += price * kilos  # viz: order
        places[j] = (price + speed, speed)
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[0]
    print(least_waiting(data[2:2 + m], data[2 + m:]))


import heapq

main()
