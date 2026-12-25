import sys


def fail(why):
    print(why)
    sys.exit(1)


n, d = map(int, open(sys.argv[1]).read().split())
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if want == ["-1"]:
    if got != ["-1"]:
        fail("no order exists, expected -1")
    sys.exit(0)
if got == ["-1"]:
    fail("an order exists but -1 was printed")
if len(got) != n:
    fail("wrong number of values")
try:
    order = [int(x) for x in got]
except ValueError:
    fail("not a number")
if order[0] != 1:
    fail("must start at post 1")
if sorted(order) != list(range(1, n + 1)):
    fail("not every post exactly once")
if sum(abs(order[i] - order[i + 1]) for i in range(n - 1)) != d:
    fail("distance is not d")
