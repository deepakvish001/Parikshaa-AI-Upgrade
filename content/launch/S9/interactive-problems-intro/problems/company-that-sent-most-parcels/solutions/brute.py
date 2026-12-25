import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    sender = data[1:]
    groups = []
    for i in range(n):
        for group in groups:
            if sender[group[0]] == sender[i]:
                group.append(i)
                break
        else:
            groups.append([i])
    for group in groups:
        if 2 * len(group) > n:
            print(group[0] + 1, len(group))
            return
    print(0, 0)


main()
