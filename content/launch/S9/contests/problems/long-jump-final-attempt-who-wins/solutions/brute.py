import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rows = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
    found = []
    for who in range(n):
        for jump in range(rows[who][2] + 1):
            table = []
            for i in range(n):
                jumps = [rows[i][0], rows[i][1]]
                if i == who:
                    jumps.append(jump)
                jumps.sort(reverse=True)
                table.append((-jumps[0], -jumps[1], i))
            table.sort()
            if table[0][2] == who:
                found.append(who + 1)
                break
    print(len(found))
    print(*found)


main()
