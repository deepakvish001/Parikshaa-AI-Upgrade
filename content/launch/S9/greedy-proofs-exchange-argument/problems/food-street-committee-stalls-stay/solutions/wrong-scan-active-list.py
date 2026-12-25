import sys
import heapq


def fewest_refused(k, s, e, c):
    # booking i holds a spot on [s[i], e[i]); c[i] = 1 cannot be refused
    order = sorted(range(len(s)), key=lambda i: s[i])
    live, out_count = [], 0
    for i in order:
        live = [j for j in live if e[j] > s[i]]
        live.append(i)
        if len(live) > k:
            pick = -1
            for j in live:
                if not c[j] and (pick < 0 or e[j] > e[pick]):
                    pick = j
            if pick < 0:
                return -1
            live.remove(pick)
            out_count += 1
    return out_count
    ends, optional = [], []
    gone = set()
    active, refused = 0, 0
    for i in order:
        while ends and ends[0][0] <= s[i]:
            if heapq.heappop(ends)[1] not in gone:
                active -= 1
        heapq.heappush(ends, (e[i], i))
        if not c[i]:
            heapq.heappush(optional, (-e[i], i))
        active += 1  # viz: book
        if active > k:
            if not optional or -optional[0][0] <= s[i]:
                return -1
            out = heapq.heappop(optional)[1]
            gone.add(out)
            active, refused = active - 1, refused + 1  # viz: refuse
    return refused


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fewest_refused(data[1], data[2::3], data[3::3], data[4::3]))


main()
