import sys


def main():
    rows = sys.stdin.read().split("\n")
    n, grace, rate, cap = map(int, rows[0].split())
    total = payers = 0
    for k in range(1, n + 1):
        reader, book, days, note = rows[k].split("|")
        fine = min(cap, max(0, int(days) - grace) * rate)
        print(f"== NOTICE {k} ==")
        print(f"Dear {reader},")
        print(f'"{book}" is {days} day(s) late.')
        print(f"Fine: Rs {fine}")
        if fine > 0:
            print("Pay at the $DESK counter.")
            payers += 1
        print("Note: " + (note or "-"))
        print("== END ==")
        total += fine
    print(f"Total: Rs {total} from {payers} readers")


main()
