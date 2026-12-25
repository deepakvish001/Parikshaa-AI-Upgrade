import sys


def friend_pairs(n, d, coach, berth):
    # Count pairs from different coaches whose berth numbers differ by exactly d.
    everyone, same = {}, {}
    total = 0
    for c, v in zip(coach, berth):
        for u in [v - d, v + d]:
            total += everyone.get(u, 0) - same.get((c, u), 0)  # viz: look
        everyone[v] = everyone.get(v, 0) + 1
        same[c, v] = same.get((c, v), 0) + 1
    return total


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    coach = [int(x) for x in data[2:2 * n + 2:2]]
    berth = [int(x) for x in data[3:2 * n + 3:2]]
    print(friend_pairs(n, d, coach, berth))


main()
