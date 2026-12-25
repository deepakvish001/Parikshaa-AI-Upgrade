import sys


def main():
    data = sys.stdin.read().split()
    n, c, k = int(data[0]), int(data[1]), int(data[2])
    chart = data[3]
    found = []
    for first in range(n - k + 1):
        same = True
        for j in range(first, first + k):
            if j // c != first // c or chart[j] != ".":
                same = False
                break
        if same:
            found.append(first + 1)
    print(len(found), found[0] if found else -1)


main()
