import sys


def count_pairs(n, village, lang):
    same_village, same_lang, same_both = {}, {}, {}
    total = 0
    for i in range(n):
        v, l = village[i], lang[i]
        a = same_village.get(v, 0)
        b = same_lang.get(l, 0)
        c = same_both.get((v, l), 0)
        total += i - a - b + c  # viz: add
        same_village[v] = a + 1
        same_lang[l] = b + 1
        same_both[(v, l)] = c + 1
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(count_pairs(n, d[1:n + 1], d[n + 1:]))


main()
