import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        n, k = int(data[2 * i + 1]), int(data[2 * i + 2])
        win = [True] * (n + 1)
        move = [0] * (n + 1)
        win[1] = False
        for x in range(2, n + 1):
            win[x] = False
            for take in range(1, min(k, x - 1) + 1):
                if not win[x - take]:
                    win[x], move[x] = True, take
                    break
        out.append(move[n])
    print("\n".join(map(str, out)))


main()
