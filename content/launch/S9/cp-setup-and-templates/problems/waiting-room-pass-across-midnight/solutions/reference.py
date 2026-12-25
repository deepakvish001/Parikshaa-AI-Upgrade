import sys


def pass_left(cases):
    # each case is (b, c, d): b and c in minutes after midnight. Return one answer per case.
    answers = []
    for b, c, d in cases:
        used = (c - b + 1440) % 1440  # viz: check
        answers.append(d - used if used <= d else -1)
    return answers


def minutes(text):
    return int(text[:2]) * 60 + int(text[3:])


def main():
    data = sys.stdin.read().split()
    cases = []
    for i in range(int(data[0])):
        b, c, d = data[1 + 3 * i: 4 + 3 * i]
        cases.append((minutes(b), minutes(c), int(d)))
    print("\n".join(map(str, pass_left(cases))))


main()
