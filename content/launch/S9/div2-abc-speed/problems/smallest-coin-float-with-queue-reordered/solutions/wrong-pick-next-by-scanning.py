import sys


def smallest_float(n, give, take):
    # give[i] coins leave the drawer, then take[i] come in. Return the smallest start.
    gain = sorted((give[i], take[i]) for i in range(n) if take[i] >= give[i])
    loss = sorted(((give[i], take[i]) for i in range(n) if take[i] < give[i]), key=lambda x: -x[1])
    balance = 0
    start = 0
    line = gain + loss
    waiting = list(range(len(line)))
    order = []
    while waiting:
        pick = 0
        for at in range(len(waiting)):
            if waiting[at] < waiting[pick]:
                pick = at
        order.append(line[waiting.pop(pick)])
    for out, back in order:
        start = max(start, out - balance)  # viz: serve
        balance += back - out
    return start


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_float(data[0], data[1::2], data[2::2]))


main()
