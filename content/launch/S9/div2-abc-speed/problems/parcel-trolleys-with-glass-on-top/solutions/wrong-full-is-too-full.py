import sys


def trolleys_needed(W, c, weight, glass):
    # Parcels are loaded in order. glass[i] is "1" or "0". Return the trolleys needed, or -1.
    used = 0
    load = 0
    items = 0
    closed = True
    for i, w in enumerate(weight):
        if w > W:
            return -1
        if closed or load + w >= W or items == c:
            used += 1
            load = 0
            items = 0
        load += w  # viz: put
        items += 1
        closed = glass[i] == "1"
    return used


def main():
    data = sys.stdin.read().split()
    n, W, c = int(data[0]), int(data[1]), int(data[2])
    weight = [int(x) for x in data[3:3 + n]]
    print(trolleys_needed(W, c, weight, data[3 + n]))


main()
