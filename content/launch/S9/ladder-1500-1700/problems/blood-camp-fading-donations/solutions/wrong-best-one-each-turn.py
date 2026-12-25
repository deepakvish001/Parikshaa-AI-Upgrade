import sys


def most_blood(a, b, k):
    rest = list(zip(b, a))
    total = 0
    for t in range(k):
        pick = max(rest, key=lambda p: p[1] - p[0] * t)
        rest.remove(pick)
        total += pick[1] - pick[0] * t
    return total
    people = []
    low = -(10 ** 18)
    best = [0] + [low] * k
    for loss, gain in people:
        for t in range(k, 0, -1):
            value = best[t - 1] + gain - loss * (t - 1)
            if value > best[t]:
                best[t] = value
        top = best[k]  # viz: person
    return top


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2::2][:n]]
    b = [int(x) for x in data[3::2][:n]]
    print(most_blood(a, b, k))


main()
