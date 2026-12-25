import sys


def settle_marks(x, c):
    # Return the runs as a flat list l1, r1, l2, r2, ...
    stack = []
    for i in range(len(x)):
        count, total = c[i], c[i] * x[i]
        merged = False
        while True:
            left, gap = divmod(total - count * (count - 1) // 2, count)
            right = left + count - 1 + (1 if gap else 0)
            if merged or not stack or stack[-1][1] < left:
                break
            merged = True
            top = stack.pop()
            count += top[2]  # viz: merge
            total += top[3]
        stack.append((left, right, count, total, gap))  # viz: push
    out = []
    for left, right, count, total, gap in stack:
        parts = [(left, right)]
        if gap:
            hole = right - gap
            parts = [(left, hole - 1), (hole + 1, right)]
        for a, b in parts:
            if out and out[-1] == a - 1:
                out[-1] = b
            else:
                out += [a, b]
    return out


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:2 * n + 1:2]]
    c = [int(v) for v in data[2:2 * n + 1:2]]
    runs = settle_marks(x, c)
    print(len(runs) // 2)
    for i in range(0, len(runs), 2):
        print(runs[i], runs[i + 1])


main()
