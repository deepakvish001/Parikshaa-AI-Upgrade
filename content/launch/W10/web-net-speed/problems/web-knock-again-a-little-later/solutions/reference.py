import sys


def run(method, base, cap, tries, last, percent, answers):
    times = [0]
    while True:
        n = len(times)
        code, _, header = answers[n - 1].partition(":")
        if code in ("429", "503"):
            again = True
        elif code in ("502", "504", "0"):
            again = method not in ("POST", "PATCH")
        else:
            again = False
        if not again:
            return "final", times
        if n >= tries:
            return "tries", times
        own = min(cap, base * 2 ** (n - 1)) * percent[n - 1] // 100
        nxt = times[-1] + max(own, int(header) * 1000 if header else 0)
        if nxt > last:
            return "late", times
        times.append(nxt)


rows = sys.stdin.read().split("\n")
for c in range(int(rows[0])):
    head = rows[1 + 3 * c].split()
    nums = [int(x) for x in head[1:]]
    word, times = run(head[0], *nums, [int(x) for x in rows[2 + 3 * c].split()], rows[3 + 3 * c].split())
    print(word, *times)
