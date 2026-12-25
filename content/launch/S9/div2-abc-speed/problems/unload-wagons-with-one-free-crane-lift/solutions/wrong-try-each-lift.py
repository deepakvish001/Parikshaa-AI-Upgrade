import sys


def smallest_fine(n, hours, rate):
    # hours[i] to empty wagon i, rate[i] rupees per waiting hour. Return the least total.
    order = sorted(range(n), key=lambda i: hours[i] / rate[i])
    best = None
    for gone in range(n):
        clock = result = 0
        for i in order:
            if i != gone:
                clock += hours[i]
                result += clock * rate[i]
        if best is None or result < best:
            best = result
    return best
    later = sum(rate)
    clock = total = saved = 0
    for at, i in enumerate(order):
        clock += hours[i]
        later -= rate[i]
        total += clock * rate[i]  # viz: add
        saved = max(saved, clock * rate[i] + hours[i] * later)
    return total - saved


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_fine(data[0], data[1::2], data[2::2]))


main()
