import sys


def most_blood(a, b, k):
    people = sorted(sorted(zip(b, a), key=lambda p: -p[1])[:k], reverse=True)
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
