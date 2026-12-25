import sys


def smallest_fine(n, hours, rate):
    # hours[i] to empty wagon i, rate[i] rupees per waiting hour. Return the least total.
    order = sorted(range(n), key=lambda i: hours[i] / rate[i])
    later = sum(rate)
    clock = total = saved = 0
    for at, i in enumerate(order):
        clock += hours[i]
        later -= rate[i]
        total += clock * rate[i]  # viz: add
        if clock * rate[i] > saved:
            saved = clock * rate[i]
            gone = i
    if n:
        clock = result = 0
        for i in order:
            if i != gone:
                clock += hours[i]
                result += clock * rate[i]
        return result
    return total - saved


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_fine(data[0], data[1::2], data[2::2]))


main()
