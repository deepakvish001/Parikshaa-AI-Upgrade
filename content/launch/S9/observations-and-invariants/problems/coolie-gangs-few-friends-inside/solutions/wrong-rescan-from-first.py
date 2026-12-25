import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, k = data[:3]
    friends = [[] for _ in range(n)]
    for u, v in zip(data[3::2], data[4::2]):
        friends[u - 1].append(v - 1)
        friends[v - 1].append(u - 1)
    gang = [0] * n
    moved = True
    while moved:
        moved = False
        for v in range(n):
            mine = gang[v]
            inside = 0
            for u in friends[v]:
                if gang[u] == mine:
                    inside += 1
            if inside > len(friends[v]) // k:
                count = [0] * min(k, len(friends[v]) + 1)
                for u in friends[v]:
                    if gang[u] < len(count):
                        count[gang[u]] += 1
                gang[v] = count.index(min(count))
                moved = True
                break
    print(*[g + 1 for g in gang])


main()
