import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    people = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    total = 0
    for i in range(n):
        coach, berth = people[i]
        for j in range(i + 1, n):
            other, seat = people[j]
            if other != coach and abs(seat - berth) == d:
                total += 1
    print(total)


main()
