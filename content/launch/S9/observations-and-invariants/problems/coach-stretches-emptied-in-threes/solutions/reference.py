import sys


def count_stretches(a):
    # Return the number of stretches that can be made all zero.
    totals = [0, 0, 0]
    seen = {(0, 0): 1}
    answer = 0
    for i, x in enumerate(a):
        totals[i % 3] += x
        key = (totals[0] - totals[1], totals[1] - totals[2])
        answer += seen.get(key, 0)  # viz: coach
        seen[key] = seen.get(key, 0) + 1
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_stretches(data[1:]))


main()
