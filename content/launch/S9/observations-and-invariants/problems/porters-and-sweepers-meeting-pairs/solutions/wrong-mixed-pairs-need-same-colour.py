import sys


def meeting_pairs(kind, r, c):
    # worker i has type kind[i] ('P' or 'S') and starts at (r[i], c[i]). Return the number of pairs.
    group = [0] * 6
    porters = sweepers = total = 0
    for i in range(len(kind)):
        if kind[i] == "P":
            key = (r[i] + c[i]) % 2
            total += group[key] + group[2 + key] + group[5 - key]
            porters += 1
        else:
            key = 2 + 2 * (r[i] % 2) + c[i] % 2
            total += group[key] + group[(r[i] + c[i]) % 2]
            sweepers += 1
        group[key] += 1  # viz: join
    return total


def main():
    data = sys.stdin.read().split()
    kind = "".join(data[3::3])
    r = [int(x) for x in data[4::3]]
    c = [int(x) for x in data[5::3]]
    print(meeting_pairs(kind, r, c))


main()
