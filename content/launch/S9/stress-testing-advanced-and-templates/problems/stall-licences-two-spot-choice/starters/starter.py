import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def best_fees(n, vendors):
    # vendors is a list of (u, v, f). Return the largest total fee.
    # TODO: your code here
    return 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    # read the input, solve, print
    pass


main()
