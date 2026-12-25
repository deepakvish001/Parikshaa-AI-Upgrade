import sys


def rival_pairs(visits):
    # visits is a list of (l, r, company). Return the number of rival pairs that meet.
    events = []
    for l, r, company in visits:
        events.append((l, 1, company))
        events.append((r, -1, company))
    events.sort(key=lambda e: (e[0], -e[1]))
    same = [0] * (len(visits) + 1)
    pairs = inside = 0
    for minute, change, company in events:
        if change == 1:
            pairs += inside - same[company]  # viz: enter
        inside += change
        same[company] += change
    return pairs


def main():
    data = list(map(int, sys.stdin.read().split()))
    visits = [tuple(data[i:i + 3]) for i in range(1, len(data), 3)]
    print(rival_pairs(visits))


main()
