import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, f = int(data[at]), int(data[at + 1])
        at += 2
        rows = []
        for _ in range(n):
            rows.append((int(data[at]), data[at + 1], data[at + 2]))
            at += 3
        solved, total = 0, 0
        for i, (minute, drill, result) in enumerate(rows):
            before = [r for m, d, r in rows[:i] if d == drill]
            if result == "PASS" and "PASS" not in before:
                solved += 1
                total += minute + f * before.count("FAIL")
        print(solved, total)


main()
