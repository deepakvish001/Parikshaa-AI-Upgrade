import sys


def count_pairs(school, village):
    by_school, by_village, by_both = {}, {}, {}
    total = 0
    for i in range(len(school)):
        s, v = school[i], village[i]
        a = by_school.get(s, 0)
        b = by_village.get(v, 0)
        c = by_both.get((s, v), 0)
        total += i - a - b + c  # viz: add
        by_school[s] = a + 1
        by_village[v] = b + 1
        by_both[(s, v)] = c + 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_pairs(data[1::2], data[2::2]))


main()
