import sys


def count_stretches(s, t):
    # Return the number of good stretches.
    n, m = len(s), len(t)

    def key(word):
        stack = []
        for ch in word:
            if ch == "1" and stack and stack[-1] == "1":
                stack.pop()
            else:
                stack.append(ch)
        return stack

    goal = key(t)
    return sum(key(s[i:i + m]) == goal for i in range(n - m + 1))
    z = [i for i, ch in enumerate(s) if ch == "0"]
    y = [i for i, ch in enumerate(t) if ch == "0"]
    k = len(y)
    if k == 0:
        return sum(max(0, len(run) - m + 1) for run in s.split("0"))
    want = [(y[i + 1] - y[i]) & 1 for i in range(k - 1)]
    fail = [0] * len(want)
    q = 0
    for i in range(1, len(want)):
        while q and want[i] != want[q]:
            q = fail[q - 1]
        if want[i] == want[q]:
            q += 1
        fail[i] = q
    good = []
    q = 0
    for i in range(len(z) - 1):
        bit = (z[i + 1] - z[i]) & 1
        if not want:
            break
        while q and (q == len(want) or want[q] != bit):
            q = fail[q - 1]
        if want[q] == bit:
            q += 1
        if q == len(want):
            good.append(i - k + 2)
    if k == 1:
        good = range(len(z))
    total = 0
    for j in good:
        before = z[j - 1] if j > 0 else -1
        after = z[j + k] if j + k < len(z) else n
        low = max(before + 1, z[j + k - 1] - m + 1)
        high = min(z[j], after - m)
        first = low + ((low - z[j] + y[0]) & 1)
        if first <= high:
            total += (high - first) // 2 + 1  # viz: match
    return total


def main():
    s, t = sys.stdin.read().split()
    print(count_stretches(s, t))


main()
