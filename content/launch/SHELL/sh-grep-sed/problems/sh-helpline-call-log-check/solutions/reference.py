import re
import sys


def main():
    rows = sys.stdin.read().split("\n")
    if rows and rows[-1] == "":
        rows.pop()
    bad = 0
    for row in rows:
        parts = row.split(" ")
        good = len(parts) == 4
        if good:
            date, time, phone, ward = parts
            d = re.fullmatch(r"([0-9]{2})/([0-9]{2})/(20[0-9]{2})", date)
            t = re.fullmatch(r"([0-9]{2}):([0-9]{2})", time)
            p = re.fullmatch(r"(\+91-|0)?([6-9][0-9]{9})", phone)
            w = re.fullmatch(r"[A-F]-([1-9][0-9]?)", ward)
            good = bool(d and t and p and w) and 1 <= int(d[1]) <= 31 and 1 <= int(d[2]) <= 12 and int(t[1]) <= 23 and int(t[2]) <= 59
        if good:
            print(f"{d[3]}-{d[2]}-{d[1]} {time} XXXXXX{p[2][-4:]} {ward}")
        else:
            bad += 1
    print(f"bad {bad}")


main()
