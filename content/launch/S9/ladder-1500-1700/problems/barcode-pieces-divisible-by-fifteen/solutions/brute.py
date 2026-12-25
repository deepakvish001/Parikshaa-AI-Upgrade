import sys


def main():
    s = sys.stdin.read().strip()
    total = 0
    for i in range(len(s)):
        r = 0
        for ch in s[i:]:
            r = (r * 10 + int(ch)) % 15
            if r == 0:
                total += 1
    print(total)


main()
