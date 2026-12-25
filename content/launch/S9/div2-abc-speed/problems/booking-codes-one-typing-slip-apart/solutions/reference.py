import sys


def slip_pairs(n, k, codes):
    # Every code has k characters. Return the number of pairs one slip apart.
    same = {}
    hidden = {}
    total = 0
    for code in codes:
        equal = same.get(code, 0)
        for p in range(k):
            key = code[:p] + "*" + code[p + 1:]
            total += hidden.get(key, 0) - equal  # viz: hide
            hidden[key] = hidden.get(key, 0) + 1
        for p in range(k - 1):
            if code[p] != code[p + 1]:
                other = code[:p] + code[p + 1] + code[p] + code[p + 2:]
                total += same.get(other, 0)
        same[code] = equal + 1
    return total


def main():
    data = sys.stdin.read().split()
    print(slip_pairs(int(data[0]), int(data[1]), data[2:]))


main()
