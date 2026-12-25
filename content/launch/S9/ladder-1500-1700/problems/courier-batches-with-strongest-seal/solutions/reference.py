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
        need, cuts = want, 0
        for p in prefix[1:n]:
            if cuts < k - 1 and p & want == need:
                cuts += 1
                need ^= want
        if cuts == k - 1:  # viz: check
            best = want
    return best


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(best_seal(n, k, a))


main()
