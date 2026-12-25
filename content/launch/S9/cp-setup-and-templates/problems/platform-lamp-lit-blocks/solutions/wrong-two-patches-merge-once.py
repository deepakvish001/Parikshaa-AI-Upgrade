import sys


def lit_blocks(n, presses):
    # Return a list with the number of lit patches after each press.
    on = set()
    patches = 0
    answers = []
    for x in presses:
        joined = 1 if (x - 1 in on) or (x + 1 in on) else 0
        if x in on:
            on.remove(x)
            patches += joined - 1  # viz: off
        else:
            on.add(x)
            patches += 1 - joined  # viz: on
        answers.append(patches)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, q = data[at], data[at + 1]
        print(*lit_blocks(n, data[at + 2: at + 2 + q]))
        at += 2 + q


main()
