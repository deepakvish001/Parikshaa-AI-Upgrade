import sys


def home_stretches(n, x, type, k):
    # Command i is type[i] k[i]. Return the number of good stretches.
    seen = {x: 1}
    flip, shift, total = 0, 0, 0
    place = x
    for i in range(len(type)):
        if type[i] == 1:
            shift = (shift + k[i]) % n
        else:
            flip, shift = 1 - flip, (k[i] - shift) % n
        place = (place + k[i]) % n if type[i] == 1 else (k[i] - place) % n
        total += seen.get(place, 0)
        seen[place] = seen.get(place, 0) + 1
    return total


def main():
    data = sys.stdin.read().split()
    n, x, q = int(data[0]), int(data[1]), int(data[2])
    type = [int(v) for v in data[3:3 + 2 * q:2]]
    k = [int(v) for v in data[4:4 + 2 * q:2]]
    print(home_stretches(n, x, type, k))


main()
