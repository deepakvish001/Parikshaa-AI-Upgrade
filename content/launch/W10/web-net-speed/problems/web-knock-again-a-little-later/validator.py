import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


t = ints(1, 1, 2000)[0]
for _ in range(t):
    head = line().split(" ")
    need(len(head) == 5 and head[0] in ("GET", "HEAD", "OPTIONS", "PUT", "DELETE", "POST", "PATCH"), "a case starts with a method and four numbers")
    need(all(x.isdigit() and str(int(x)) == x for x in head[1:]), "whole numbers")
    base, cap, tries, last = map(int, head[1:])
    need(1 <= base <= cap <= 3600000 and 1 <= tries <= 60 and last <= 1000000000, "a number of the plan is out of range")
    ints(tries, 0, 100)
    answers = line().split(" ")
    need(len(answers) == tries, "one answer for each try")
    for a in answers:
        code, colon, header = a.partition(":")
        need(code == "0" or (len(code) == 3 and code.isdigit() and 200 <= int(code) <= 599), "a status is 0 or from 200 to 599")
        need(not colon or (code in ("429", "503") and header.isdigit() and str(int(header)) == header and int(header) <= 100000), "only 429 and 503 carry a number of seconds up to 100000")

need(AT == len(DATA), "extra lines at the end")
