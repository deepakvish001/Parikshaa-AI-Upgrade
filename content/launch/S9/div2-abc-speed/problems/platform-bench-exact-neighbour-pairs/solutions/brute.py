import sys


def main():
    n, k, p = map(int, sys.stdin.read().split())
    for mask in range(1 << n):
        plan = format(mask, "0%db" % n)
        if plan.count("1") != k:
            continue
        if sum(1 for i in range(n - 1) if plan[i] == "1" and plan[i + 1] == "1") == p:
            print(plan)
            return
    print(-1)


main()
