def fits(t, limits):
    now = 0
    for i in sorted(range(len(t)), key=limits.__getitem__):
        now += t[i]
        if now > limits[i]:
            return False
    return True


def smallest_worst_fine(t, d, w):
    # order i: minutes t[i], promised minute d[i], fine per late minute w[i]
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
