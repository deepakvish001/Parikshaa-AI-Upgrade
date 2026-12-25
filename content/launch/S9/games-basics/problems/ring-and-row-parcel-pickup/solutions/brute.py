import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, k, shape = int(data[3 * i + 1]), int(data[3 * i + 2]), data[3 * i + 3]
        moves = []
        for start in range(n):
            mask = 0
            for length in range(min(k, n)):
                slot = start + length
                if slot >= n:
                    if shape == "row":
                        break
                    slot -= n
                mask |= 1 << slot
                moves.append(mask)
        win = [False] * (1 << n)
        for left in range(1, 1 << n):
            for m in moves:
                if left & m == m and not win[left ^ m]:
                    win[left] = True
                    break
        print("First" if win[-1] else "Second")


main()
