import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        s1, p1, s2, p2 = data[1 + 4 * i: 5 + 4 * i]
        start = max(s1, s2)
        answer = -1
        for minute in range(start, start + p1 * p2 + 1):
            if (minute - s1) % p1 == 0 and (minute - s2) % p2 == 0:
                answer = minute
                break
        print(answer)


main()
