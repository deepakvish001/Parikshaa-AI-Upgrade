import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, k = data[:3]
    friends = [[] for _ in range(n)]
    for i in range(m):
        u, v = data[3 + 2 * i] - 1, data[4 + 2 * i] - 1
        friends[u].append(v)
        friends[v].append(u)
    gang = [0] * n

    def place(i):
        if i == n:
            return all(sum(gang[u] == gang[v] for u in friends[v]) <= len(friends[v]) // k for v in range(n))
        for g in range(min(k, i + 1)):
            gang[i] = g
            if place(i + 1):
                return True
        return False

    place(0)
    print(*[g + 1 for g in gang])


main()
