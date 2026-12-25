import sys


def drill_score(f, attempts):
    # attempts is a list of (minute, drill, result). Return (cleared, penalty).
    fails = {}
    cleared = set()
    total = 0
    for minute, drill, result in attempts:
        if drill not in cleared:  # viz: read
            if result == "FAIL":
                fails[drill] = fails.get(drill, 0) + 1
            elif result == "PASS":
                cleared.add(drill)
                total += minute + f * fails.get(drill, 0)
    return len(cleared), total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, f = int(data[at]), int(data[at + 1])
        at += 2
        attempts = []
        for _ in range(n):
            attempts.append((int(data[at]), int(data[at + 1]), data[at + 2]))
            at += 3
        print(*drill_score(f, attempts))


main()
