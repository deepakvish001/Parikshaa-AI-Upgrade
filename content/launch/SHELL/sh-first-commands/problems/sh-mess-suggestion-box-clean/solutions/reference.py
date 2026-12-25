import sys


def main():
    rows = sys.stdin.read().split("\n")
    if rows and rows[-1] == "":
        rows.pop()
    shouts = 0
    for note in rows[1:]:
        shouts += note.count("!")
        kept = ""
        for ch in note:
            if ch.isdigit():
                continue
            if ch == " " and kept.endswith(" "):
                continue
            kept += ch.upper()
        print(kept)
    print("shouts:", shouts)


main()
