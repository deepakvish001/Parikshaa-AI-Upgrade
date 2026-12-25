import sys


def last_token_parity(a, queries):
    # queries is a list of (l, r), 1-based. Return a string of 'O' and 'E'.
    odd = [0]
    for x in a:
        odd.append((odd[-1] + x) % 2)  # viz: add
    return "".join("O" if odd[r] != odd[l - 1] else "E" for l, r in queries)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:n + 2]
    queries = [(data[n + 2 + 2 * k], data[n + 3 + 2 * k]) for k in range(q)]
    print(last_token_parity(a, queries))


main()
