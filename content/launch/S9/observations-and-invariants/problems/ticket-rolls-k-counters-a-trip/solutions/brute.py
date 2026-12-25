import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        a = data[at + 2:at + 2 + n]
        at += 2 + n

        @lru_cache(maxsize=None)
        def done(need):
            if need[-1] == 0:
                return True
            open_ones = [i for i in range(n) if need[i] > 0]
            for pick in combinations(open_ones, k):
                after = list(need)
                for i in pick:
                    after[i] -= 1
                if done(tuple(sorted(after))):
                    return True
            return False

        answer = -1
        for final in range(max(a), max(a) + 26):
            need = tuple(sorted(final - x for x in a))
            if sum(need) % k == 0 and done(need):
                answer = sum(need) // k
                break
        print(answer)


from functools import lru_cache
from itertools import combinations

main()
