import sys


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        l, r, c = int(data[1 + 3 * k]), int(data[2 + 3 * k]), data[3 + 3 * k]
        after = {"R": "G", "G": "B", "B": "R"}
        train = "R"
        while len(train) < r:
            one = "".join(after[x] for x in train)
            two = "".join(after[x] for x in one)
            train = train + one + two
        print(train[l - 1:r].count(c))


main()
