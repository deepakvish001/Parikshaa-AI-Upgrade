import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rotis = [int(x) for x in data[1:n + 1]]
    total = sum(rotis)
    top = max(rotis)
    for level in range(top, top + n * 10**4 + 1):
        carry = 0
        for i, x in enumerate(rotis):
            carry = level - x - carry
            if carry < 0:
                break
        if i == n - 1 and carry == 0:
            print((n * level - total) // 2)
            return
    print(-1)


main()
