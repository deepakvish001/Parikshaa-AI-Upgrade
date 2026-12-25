import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    speed = [Fraction(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    for i in range(n):
        beaten = False
        same = 0
        for j in range(n):
            if speed[j] > speed[i]:
                beaten = True
                break
            if speed[j] == speed[i]:
                same += 1
        if not beaten:
            print(i + 1, same)
            return


main()
