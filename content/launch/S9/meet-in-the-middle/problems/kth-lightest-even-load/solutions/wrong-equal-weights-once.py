import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, w = data[1], data[2:]
    even, odd = {0}, set()
    for x in w[:20]:
        even, odd = even | {s + x for s in odd}, odd | {s + x for s in even}
    order = sorted(even)
    print(order[min(k, len(order)) - 1])


main()
