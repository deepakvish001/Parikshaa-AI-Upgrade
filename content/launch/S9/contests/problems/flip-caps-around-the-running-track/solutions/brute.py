import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2 : 2 + n]]
    whistles = []
    for start in range(n):
        mask = 0
        for j in range(k):
            mask ^= 1 << ((start + j) % n)
        whistles.append(mask)
    seen = {0}
    todo = [0]
    while todo:
        red = todo.pop()
        for w in whistles:
            if red ^ w not in seen:
                seen.add(red ^ w)
                todo.append(red ^ w)
    print(max(sum(-a[i] if red >> i & 1 else a[i] for i in range(n)) for red in seen))


main()
