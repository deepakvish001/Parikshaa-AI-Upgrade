import sys


def lead_changes(n, m, asha, bela):
    i = j = 0
    left_a, left_b = asha[0][0], bela[0][0]
    gap = last = changes = 0
    while i < n and j < m:
        step = min(left_a, left_b)
        gap += step * (asha[i][1] - bela[j][1])  # viz: piece
        if gap:
            now = 1 if gap > 0 else -1
            if last and now != last:
                changes += 1
            last = now
        left_a -= step
        left_b -= step
        if left_a == 0:
            i += 1
            if i < n:
                left_a = asha[i][0]
        if left_b == 0:
            j += 1
            if j < m:
                left_b = bela[j][0]
    return changes


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    pairs = list(zip(data[2::2], data[3::2]))
    print(lead_changes(n, m, pairs[:n], pairs[n:]))


main()
