import sys


def lengths(size, ends):
    events = [(0, 0), (size, 0)]
    for a, b in ends:
        events.append((a, 1))
        events.append((b, -1))
    events.sort()
    length = [0] * (len(ends) + 1)
    cover, last = 0, 0
    for at, change in events:
        length[cover] += at - last  # viz: cut
        cover += change
        last = at
    return length


def coat_area(W, H, k, bands):
    # bands[i] = (t, a, b). Return the area with at least k coats.
    across = lengths(W, [(a, b) for t, a, b in bands if t == 1])
    down = lengths(H, [(a, b) for t, a, b in bands if t == 2])
    at_least = [0] * (len(down) + 1)
    for j in range(len(down) - 1, -1, -1):
        at_least[j] = at_least[j + 1] + down[j]
    def pieces(size, t):
        events = sorted([(0, 0), (size, 0)] + [(a, 1) for s, a, b in bands if s == t] + [(b, -1) for s, a, b in bands if s == t])
        found, cover, last = [], 0, 0
        for at, change in events:
            if at > last:
                found.append((at - last, cover))
            cover += change
            last = at
        return found
    area = 0
    rows = pieces(H, 2)
    for width, i in pieces(W, 1):
        for height, j in rows:
            if i + j >= k:
                area += width * height
    return area


def main():
    data = list(map(int, sys.stdin.read().split()))
    W, H, k, n = data[:4]
    bands = [tuple(data[4 + 3 * i:7 + 3 * i]) for i in range(n)]
    print(coat_area(W, H, k, bands))


main()
