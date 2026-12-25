import sys


def main():
    data = sys.stdin.read().split()
    n, k, q = int(data[0]), int(data[1]), int(data[2])
    tracks = [[] for _ in range(k + 1)]
    for wagon in range(1, n + 1):
        tracks[int(data[2 + wagon])].append(wagon)
    at = 3 + n
    for _ in range(q):
        kind, a = data[at], int(data[at + 1])
        at += 2
        if kind == "1":
            b = int(data[at])
            at += 1
            tracks[b] = tracks[b] + tracks[a]
            tracks[a] = []
        elif kind == "2":
            tracks[a] = tracks[a][::-1]
        elif tracks[a]:
            print(tracks[a][0])
            tracks[a] = tracks[a][1:]
        else:
            print(0)


main()
