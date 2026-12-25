import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    acts = [(data[i], data[i + 1]) for i in range(1, 2 * data[0] + 1, 2)]
    left, right = set(), set()
    last = -1
    for s, e, i in sorted(((s, e, i) for i, (s, e) in enumerate(acts)), key=lambda a: a[1]):
        if s >= last:
            last = e
            left.add(i)
    first = 10**10
    for s, e, i in sorted(((s, e, i) for i, (s, e) in enumerate(acts)), key=lambda a: -a[0]):
        if e <= first:
            first = s
            right.add(i)
    print(len(left), len(left | right), len(left & right))


main()
