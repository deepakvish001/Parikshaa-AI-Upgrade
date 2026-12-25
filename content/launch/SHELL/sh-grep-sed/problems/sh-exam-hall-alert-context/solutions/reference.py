import sys


def main():
    rows = sys.stdin.read().split("\n")
    if rows and rows[-1] == "":
        rows.pop()
    before, after = map(int, rows[0].split())
    log = rows[1:]
    chosen = set()
    for i, row in enumerate(log):
        words = row.split(" ")
        if len(words) > 1 and words[1] == "ALERT":
            for j in range(i - before, i + after + 1):
                if 0 <= j < len(log):
                    chosen.add(j)
    if not chosen:
        print("ALL CALM")
        return
    previous = None
    for j in sorted(chosen):
        if previous is not None and j > previous + 1:
            print("--")
        print(log[j])
        previous = j


main()
