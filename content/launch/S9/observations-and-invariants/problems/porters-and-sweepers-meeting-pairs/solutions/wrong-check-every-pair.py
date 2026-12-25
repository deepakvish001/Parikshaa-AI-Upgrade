import sys


def main():
    data = sys.stdin.read().split()
    kind = data[3::3]
    r = [int(x) for x in data[4::3]]
    c = [int(x) for x in data[5::3]]
    total = 0
    for i in range(len(kind)):
        for j in range(i):
            if kind[i] != kind[j]:
                total += 1
            elif kind[i] == "P":
                total += (r[i] + c[i] - r[j] - c[j]) % 2 == 0
            else:
                total += (r[i] - r[j]) % 2 == 0 and (c[i] - c[j]) % 2 == 0
    print(total)


main()
