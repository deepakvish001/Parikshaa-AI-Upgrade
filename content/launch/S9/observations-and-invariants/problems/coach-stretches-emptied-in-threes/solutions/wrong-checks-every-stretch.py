import sys


def count_stretches(a):
    # Return the number of stretches that can be made all zero.
    answer = 0
    for l in range(len(a)):
        s = [0, 0, 0]
        for r in range(l, len(a)):
            s[r % 3] += a[r]
            answer += s[0] == s[1] == s[2]
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_stretches(data[1:]))


main()
