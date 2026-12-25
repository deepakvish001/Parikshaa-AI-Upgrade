import sys


def return_times(n, p, c):
    # p[i] and c[i] are given for i = 1..n. Return a list of n answers.
    answer = [0] * (n + 1)
    done = [False] * (n + 1)
    seen = [0] * (n + 1)
    for start in range(1, n + 1):
        if done[start]:
            continue
        ring = []
        at = start
        while not done[at]:
            done[at] = True
            ring.append(at)
            at = p[at]
        size = len(ring)
        for i in range(2 * size - 1, -1, -1):
            shelf = ring[i % size]
            if i < size:
                answer[shelf] = seen[c[shelf]] - i  # viz: gap
            seen[c[shelf]] = i
    return answer[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [0] + [int(x) for x in data[1:n + 1]]
    c = [0] + [int(x) for x in data[n + 1:2 * n + 1]]
    print(*return_times(n, p, c))


main()
