import sys


asked = 0
N = D = LIMIT = 0
WET = []  # WET[i] is the number of wet slots among 1..i


def scan(l, r):
    # The number of wet slots from l to r.
    global asked
    asked += 1  # viz: scan
    if asked > LIMIT or not 1 <= l <= r <= N:
        print("Too many questions")
        sys.exit(0)
    return WET[r] - WET[l - 1]


def wet_slots(n):
    # Return the list of wet slots in increasing order.
    found = []

    def search(l, r, wet):
        if wet == 0:
            return
        if wet == r - l + 1:
            found.extend(range(l, r + 1))
            return
        mid = (l + r) // 2
        left = scan(l, mid)
        search(l, mid, left)
        search(mid + 1, r, wet - left)

    total = scan(1, n)
    for k in range(1, total + 1):
        lo, hi = 1, n
        while lo < hi:
            mid = (lo + hi) // 2
            if scan(1, mid) >= k:
                hi = mid
            else:
                lo = mid + 1
        found.append(lo)
    return found


def main():
    global N, D, LIMIT, WET
    data = sys.stdin.read().split()
    N, D = int(data[0]), int(data[1])
    WET = [0] * (N + 1)
    for x in data[2:]:
        WET[int(x)] = 1
    for i in range(1, N + 1):
        WET[i] += WET[i - 1]
    LIMIT = 1 + sum(min(2**h, D) for h in range((N - 1).bit_length()))
    found = wet_slots(N)
    print(len(found))
    if found:
        print(*found)


main()
