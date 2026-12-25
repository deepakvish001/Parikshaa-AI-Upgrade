import sys


def family_spots(chart, c, k):
    # chart[i] is "." (free) or "X". Return (count of choices, smallest first berth or -1).
    run = 0
    count = 0
    first = -1
    for i in range(len(chart)):
        if i % c == 0:
            run = 0
        run = run + 1 if chart[i] == "." else 0  # viz: berth
        if run >= k:
            count += 1
            if first == -1:
                first = i - k + 2
            run = 0
    return count, first


def main():
    data = sys.stdin.read().split()
    c, k = int(data[1]), int(data[2])
    print(*family_spots(data[3], c, k))


main()
