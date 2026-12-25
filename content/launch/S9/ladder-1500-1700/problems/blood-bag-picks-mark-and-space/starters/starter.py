from bisect import bisect_right


def picks(v, g):
    found = [(0, 0)]
    for size, mark in zip(v, g):
        found += [(x ^ mark, s + size) for x, s in found]
    return found


def count_picks(n, C, T, v, g):
    # Return the number of accepted picks.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
