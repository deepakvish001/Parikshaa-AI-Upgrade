import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    people = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    print(max(sum(a - b * t for t, (a, b) in enumerate(order)) for order in permutations(people, k)))


main()
