import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], int(A[2])
def digits(k):
    return "".join(rng.choice("0123456789") for _ in range(k))
def two(lo, hi):
    return "%02d" % rng.randint(lo, hi)
def parts():
    date = two(1, 31) + "/" + two(1, 12) + "/20" + digits(2)
    time = two(0, 23) + ":" + two(0, 59)
    phone = rng.choice(["", "+91-", "0"]) + rng.choice("6789") + digits(9)
    ward = rng.choice("ABCDEF") + "-" + str(rng.randint(1, 99))
    return [date, time, phone, ward]
def broken():
    d, t, p, w = parts()
    what = rng.choice(["date", "time", "phone", "ward", "extra"])
    if what == "date":
        d = rng.choice(["00" + d[2:], "32" + d[2:], "39" + d[2:], d[:3] + "00" + d[5:], d[:3] + "13" + d[5:], d[:6] + "1999", d.replace("/", "-"), d[1:]])
    elif what == "time":
        t = rng.choice(["24:00", "29:15", "12:60", "7:30", "12.30"])
    elif what == "phone":
        p = rng.choice([rng.choice("012345") + digits(9), "9" + digits(8), "9" + digits(10), "+91" + "9" + digits(9), "91-9" + digits(9), "+919-" + digits(9), "00" + "9" + digits(9)])
    elif what == "ward":
        w = rng.choice(["G-4", "a-4", "B-0", "B-05", "C-100", "D7"])
    line = " ".join([d, t, p, w])
    if what == "extra":
        line = rng.choice([line + " ok", line + "x", "at " + line, "1" + line, line.replace(" ", "  ", 1), line + " " + w, ""])
    return line
rows = []
for i in range(size):
    good = " ".join(parts())
    if kind == "good":
        rows.append(good)
    elif kind == "bad":
        rows.append(broken())
    else:
        rows.append(good if rng.random() < 0.5 else broken())
if rows[-1] == "":
    rows[-1] = "?"
print("\n".join(rows))
