import functools
import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k, m = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3

        @functools.lru_cache(maxsize=None)
        def ends(state):
            if len(state) == 1:
                return frozenset([(0, state[0])])
            out = set()
            for i in range(len(state)):
                for j in range(len(state)):
                    if i == j:
                        continue
                    after = list(state)
                    after[j] += 1
                    if after[j] == k:
                        after.pop(j)
                    for bouts, lost in ends(tuple(sorted(after))):
                        out.add((bouts + 1, lost))
            return frozenset(out)

        answer = -1
        for bouts, lost in ends(tuple([0] * n)):
            if bouts == m:
                answer = lost
        print(answer)


main()
