import sys


def fewest_servings(n, rotis):
    s = 0
    least = 0
    s_total = 0
    odd_pairs = 0
    for i in range(1, n):
        s = rotis[i - 1] - s  # viz: pair
        s_total += s
        if i % 2 == 1:
            odd_pairs += 1
            least = max(least, s)
        elif s > 0:
            return -1
    last = rotis[n - 1] - s
    if n % 2 == 0:
        if last != 0:
            return -1
        level = max(least, max(rotis))
    else:
        level = last
        if level < least or level < max(rotis):
            return -1
    return odd_pairs * level - s_total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(fewest_servings(n, [int(x) for x in data[1:n + 1]]))


main()
