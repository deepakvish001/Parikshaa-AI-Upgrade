import sys


def main():
    rows = sys.stdin.read().split("\n")
    if rows and rows[-1] == "":
        rows.pop()
    kept = [row for row in rows if row.lstrip(" \t") != "" and not row.lstrip(" \t").startswith("#")]
    print("\n".join(kept) if kept else "EMPTY")


main()
