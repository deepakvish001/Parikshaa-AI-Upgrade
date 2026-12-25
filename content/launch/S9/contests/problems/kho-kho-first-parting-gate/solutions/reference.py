import sys


def split_score(codes):
    total = 0
    groups = [(codes, 0)]
    while groups:
        group, gate = groups.pop()
        if len(group) < 2 or gate == 30:
            continue
        left = [c for c in group if not c >> gate & 1]
        right = [c for c in group if c >> gate & 1]
        if left and right:
            worth = 1 << gate
            total += len(left) * len(right) * worth  # viz: part
        groups.append((left, gate + 1))
        groups.append((right, gate + 1))
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(split_score(data[1:]))


main()
