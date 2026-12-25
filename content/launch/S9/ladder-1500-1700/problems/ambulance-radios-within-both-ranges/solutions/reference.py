import sys


def count_links(n, c, s):
    # Return the number of linked pairs.
    below = [0] * (1 << 21)
    total = 0
    for i in sorted(range(n), key=lambda i: -s[i]):
        code, limit = c[i], s[i]
        node = 1
        for bit in range(19, -1, -1):
            mine = code >> bit & 1
            if limit >> bit & 1:
                total += below[2 * node + mine]
                node = 2 * node + (mine ^ 1)
            else:
                node = 2 * node + mine
        total += below[node]  # viz: count
        node = (1 << 20) | code
        while node:
            below[node] += 1
            node >>= 1
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:n + 1]]
    s = [int(x) for x in data[n + 1:]]
    print(count_links(n, c, s))


main()
