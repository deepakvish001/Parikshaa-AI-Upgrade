import sys


def main():
    n, k, s = map(int, sys.stdin.read().split())
    seen = set()

    def go(left, last, need):
        if left == 0:
            return [] if need == 0 else None
        if need < left or need > left * k or (left, last, need) in seen:
            return None
        for x in range(1, k + 1):
            if x != last:
                rest = go(left - 1, x, need - x)
                if rest is not None:
                    return [x] + rest
        seen.add((left, last, need))
        return None

    found = go(n, 0, s)
    print(-1 if found is None else " ".join(map(str, found)))


main()
