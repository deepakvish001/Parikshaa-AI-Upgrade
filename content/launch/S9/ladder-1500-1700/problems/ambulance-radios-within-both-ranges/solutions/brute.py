import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:n + 1]]
    s = [int(x) for x in data[n + 1:]]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            gap = c[i] ^ c[j]
            if gap <= s[i] and gap <= s[j]:
                total += 1
    print(total)


main()
