import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        q = data[at + 1]
        at += 2
        on = set()
        out = []
        for x in data[at: at + q]:
            on ^= {x}
            order = sorted(on)
            patches = sum(1 for i, v in enumerate(order) if i == 0 or order[i - 1] != v - 1)
            out.append(patches)
        at += q
        print(*out)


main()
