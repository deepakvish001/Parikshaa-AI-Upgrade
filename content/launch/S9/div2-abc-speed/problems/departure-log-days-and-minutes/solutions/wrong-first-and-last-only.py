import sys


def log_span(times):
    # times[i] is "HH:MM". Return (days, minutes).
    days, passed = 1, 0
    before = int(times[0][:2]) * 60 + int(times[0][3:])
    for i in range(1, len(times)):
        now = int(times[i][:2]) * 60 + int(times[i][3:])
        if now <= before:
            days += 1
            passed += 1440
        passed += now - before  # viz: gap
        before = now
    first = int(times[0][:2]) * 60 + int(times[0][3:])
    if len(times) == 1:
        return 1, 0
    return (1 if before > first else 2), (before - first) % 1440


def main():
    data = sys.stdin.read().split()
    print(*log_span(data[1:]))


main()
