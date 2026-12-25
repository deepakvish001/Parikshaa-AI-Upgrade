import sys

data = open(sys.argv[1]).read().split()
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()


def no(why):
    print(why)
    sys.exit(1)


n, k, p = map(int, data[:3])
if len(got) != 1:
    no("print exactly one token")
plan = got[0]
if want == ["-1"]:
    if plan != "-1":
        no("no plan exists, the answer is -1")
    sys.exit(0)
if plan == "-1":
    no("a plan exists")
if len(plan) != n or set(plan) - {"0", "1"}:
    no("the plan must be n characters 0 or 1")
if plan.count("1") != k:
    no("wrong number of passengers")
if sum(1 for i in range(n - 1) if plan[i:i + 2] == "11") != p:
    no("wrong number of neighbour pairs")
