import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    added = 0
    while sum(a) % n:
        a[0] += 1
        added += 1
    goal = sum(a) // n
    if sum(i * (x - goal) for i, x in enumerate(a, 1)) % n == 0:
        print(added)
        return
    if added:
        print(added)
        return
    for piece in range(n):
        for place in range(n):
            b = a[:]
            b[place] += n
            if sum(i * x for i, x in enumerate(b, 1)) < 0:
                return
    print(n)


main()
