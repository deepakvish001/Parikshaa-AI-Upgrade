import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows = [(data[i], data[i + 1]) for i in range(1, 2 * data[0] + 1, 2)]
    need = []
    for skip in range(len(rows)):
        rest = rows[:skip] + rows[skip + 1:]
        need.append(max([sum(1 for a, b in rest if a <= s < b) for s, _ in rest], default=0))
    best = min(need)
    print(best, need.count(best))


main()
