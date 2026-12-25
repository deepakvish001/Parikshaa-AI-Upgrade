import sys


def fewest_groups(n, lot):
    top = max(lot)
    count = [0] * (top + 1)
    for x in lot:
        count[x] += 1
    below = [0] * (top + 1)
    answer = 0
    for v in range(1, top + 1):
        if count[v]:
            chain = below[v] + count[v]
            answer = max(answer, chain)  # viz: value
            for m in range(2 * v, top + 1, v):
                if below[m] < chain:
                    below[m] = chain
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(fewest_groups(n, [int(x) for x in data[1:n + 1]]))


main()
