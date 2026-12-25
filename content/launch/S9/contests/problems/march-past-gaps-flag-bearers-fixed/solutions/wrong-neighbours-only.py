import sys


def twice_shortest_time(n, d, x, flag):
    # Students are x[0..n-1] in line order; flag[i] is 1 for a flag bearer. Return 2*T, or -1.
    walker = fixed = -10**18
    answer = 0
    for i in range(n):
        b = x[i] - i * d
        if flag[i] == 1:
            if fixed > b:
                return -1
            answer = max(answer, 2 * (walker - b))  # viz: bearer
            fixed = b
            walker = -10**18
        else:
            answer = max(answer, walker - b, 2 * (fixed - b))  # viz: walker
            walker = b
    return answer


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    flag = [int(c) for c in data[2 + n]]
    print(twice_shortest_time(n, d, x, flag))


main()
