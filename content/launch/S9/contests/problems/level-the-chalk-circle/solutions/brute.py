import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]

    def solvable(c):
        if sum(c) % n:
            return False
        goal = sum(c) // n
        need = [goal - x for x in c]
        span = sum(abs(x) for x in need) * n + n
        # defender 1 moves 0 times; try every count for defender 2, the rest is forced
        for second in range(-span, span + 1):
            m = [0, second]
            for i in range(1, n - 1):
                m.append(2 * m[i] - m[i - 1] + need[i])
            if all(m[i - 1] + m[(i + 1) % n] - 2 * m[i] == need[i] for i in range(n)):
                return True
        return False

    def spread(extra, start):
        if extra == 0:
            return solvable(a)
        for i in range(start, n):
            a[i] += 1
            found = spread(extra - 1, i)
            a[i] -= 1
            if found:
                return True
        return False

    k = 0
    while not spread(k, 0):
        k += 1
    print(k)


main()
