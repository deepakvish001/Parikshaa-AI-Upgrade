import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def fewest_groups(n, q, tracks):
    # q[i] is the spare ports of junction i + 1, tracks is a list of (u, v). Return the fewest groups.
    # TODO: your code here
    return 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    # read the input, solve, print
    pass


main()
