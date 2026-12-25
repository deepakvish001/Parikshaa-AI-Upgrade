import sys


def fail(message):
    print(message)
    sys.exit(1)


n, k, s = map(int, open(sys.argv[1]).read().split())
expected = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if expected == ["-1"] or got == ["-1"]:
    if expected != got:
        fail("one side says there is no sheet and the other does not")
    sys.exit(0)
if len(got) != n:
    fail("wrong count of targets")
if not all(x.isdigit() and len(x) <= 10 for x in got):
    fail("not a plain positive integer")
sheet = [int(x) for x in got]
if not all(1 <= x <= k for x in sheet):
    fail("a target is outside 1..k")
if any(x == y for x, y in zip(sheet, sheet[1:])):
    fail("two neighbours are equal")
if sum(sheet) != s:
    fail("wrong total")
