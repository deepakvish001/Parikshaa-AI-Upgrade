import sys


def main():
    s, t = sys.stdin.read().split()
    seen = {t}
    queue = [t]
    for word in queue:
        for i in range(len(word) - 2):
            part = word[i:i + 3]
            if part in ("110", "011"):
                other = "011" if part == "110" else "110"
                new = word[:i] + other + word[i + 3:]
                if new not in seen:
                    seen.add(new)
                    queue.append(new)
    print(sum(s[i:i + len(t)] in seen for i in range(len(s) - len(t) + 1)))


main()
