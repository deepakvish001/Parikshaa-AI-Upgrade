import sys


def flips_needed(weights, roster, targets):
    # Return a list: for each target the fewest L to H changes, or -1.
    order = sorted(weights)
    heavy = roster.count("H")
    answer = []
    for target in targets:
        light = 0
        for w in order:
            if w < target:
                light += 1
        heavy = sum(1 for c in roster if c == "H")
        answer.append(-1 if light == len(order) else max(0, light - heavy))  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    weights = [int(x) for x in data[2:2 + n]]
    print(*flips_needed(weights, data[2 + n], [int(x) for x in data[3 + n:3 + n + q]]))


import bisect

main()
