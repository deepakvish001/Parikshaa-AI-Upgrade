import sys


def best_seal(n, k, a):
    # Return the largest AND of the k batch XORs.
    prefix = [0]
    for x in a:
        prefix.append(prefix[-1] ^ x)
    best = 0
    for bit in range(29, -1, -1):
        want = best | (1 << bit)
        run, batches = 0, 0
        for x in a:
            run ^= x
            if run & want == want:
                batches += 1
                run = 0
        if batches >= k:
            best = want
    return best


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(best_seal(n, k, a))


main()
