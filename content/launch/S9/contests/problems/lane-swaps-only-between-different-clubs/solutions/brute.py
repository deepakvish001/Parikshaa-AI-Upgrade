import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    start = tuple(zip(data[1 : n + 1], data[n + 1 :]))
    frontier = [start]
    seen = {start}
    steps = 0
    while frontier:
        following = []
        for state in frontier:
            if all(state[i][0] == i + 1 for i in range(n)):
                print(steps)
                return
            for i in range(n):
                for j in range(i + 1, n):
                    if state[i][1] == state[j][1]:
                        continue
                    other = list(state)
                    other[i], other[j] = other[j], other[i]
                    other = tuple(other)
                    if other not in seen:
                        seen.add(other)
                        following.append(other)
        frontier = following
        steps += 1
    print(-1)


main()
