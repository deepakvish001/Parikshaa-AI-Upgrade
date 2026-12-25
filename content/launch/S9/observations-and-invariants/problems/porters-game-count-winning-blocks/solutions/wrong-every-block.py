import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) % 2 for x in data[1:]]
    n = len(a)
    wins = 0
    for left in range(n):
        count = dist = 0
        for right in range(left, n):
            dist = (dist + count) % 2
            count = (count + a[right]) % 2
            wins += dist
    print(wins)


main()
