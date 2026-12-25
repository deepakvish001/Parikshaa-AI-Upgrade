import sys
from functools import lru_cache
from itertools import combinations


def final(weights, roster):
    @lru_cache(maxsize=None)
    def play(left, step):
        if step == len(roster):
            return weights[left.bit_length() - 1]
        options = [play(left & ~(1 << i), step + 1) for i in range(len(weights)) if left >> i & 1]
        return max(options) if roster[step] == "H" else min(options)

    return play((1 << len(weights)) - 1, 0)


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    weights = [int(x) for x in data[2:2 + n]]
    roster = data[2 + n]
    lows = [i for i, c in enumerate(roster) if c == "L"]
    cache = {}
    out = []
    for target in data[3 + n:3 + n + q]:
        answer = -1
        for count in range(len(lows) + 1):
            for chosen in combinations(lows, count):
                text = "".join("H" if i in chosen else c for i, c in enumerate(roster))
                if text not in cache:
                    cache[text] = final(weights, text)
                if cache[text] >= int(target):
                    answer = count
                    break
            if answer >= 0:
                break
        out.append(answer)
    print(*out)


main()
