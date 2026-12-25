import sys


def main():
    data = sys.stdin.read().split()
    times = data[1:]
    hour, minute = int(times[0][:2]), int(times[0][3:])
    days, passed = 1, 0
    for target in times[1:]:
        while True:
            minute += 1
            passed += 1
            if minute == 60:
                minute = 0
                hour += 1
            if hour == 24:
                hour = 0
                days += 1
            if "%02d:%02d" % (hour, minute) == target:
                break
    print(days, passed)


main()
