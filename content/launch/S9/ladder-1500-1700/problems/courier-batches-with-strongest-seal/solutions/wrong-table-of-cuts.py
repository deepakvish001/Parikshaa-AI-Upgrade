import sys


def best_seal(n, k, a):
    # Return the largest AND of the k batch XORs.
    prefix = [0]
    for x in a:
        prefix.append(prefix[-1] ^ x)
    best = 0
    for bit in range(29, -1, -1):
        want = best | (1 << bit)
        if prefix[n] & want != (want if k % 2 else 0):
            continue
        reach = [True] + [False] * n
        for _ in range(k):
            after = [False] * (n + 1)
            seen = set()
            for r in range(1, n + 1):
                if reach[r - 1]:
                    seen.add(prefix[r - 1] & want)
                after[r] = any((prefix[r] ^ s) & want == want for s in seen)
            reach = after
        if reach[n]:
            best = want
    return best


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(best_seal(n, k, a))


main()
