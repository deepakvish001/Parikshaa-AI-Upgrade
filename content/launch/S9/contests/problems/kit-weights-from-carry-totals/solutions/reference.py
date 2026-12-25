import sys


def kit_weights(c, b):
    # Return the list of weights, or an empty list if impossible.
    n = len(b)
    others = sum(b) - n * c
    if others % (n - 1):
        return []
    total = others // (n - 1)
    a = []
    for x in b:
        weight = total - (x - c)
        if weight < 1:
            return []
        a.append(weight)  # viz: bag
    return a


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = kit_weights(data[1], data[2:])
    if a:
        print(*a)
    else:
        print(-1)


main()
