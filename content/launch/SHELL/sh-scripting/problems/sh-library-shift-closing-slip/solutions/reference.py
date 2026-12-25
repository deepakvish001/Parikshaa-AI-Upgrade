import sys


def main():
    data = sys.stdin.read().split("\n")
    pos = 1
    for shift in range(1, int(data[0]) + 1):
        b, m = map(int, data[pos].split())
        pos += 1
        stock = {}
        for row in data[pos:pos + b]:
            code, copies = row.split()
            stock[code] = int(copies)
        pos += b
        done = missed = status = 0
        last = "none"
        for row in data[pos:pos + m]:
            op, arg = row.split()
            if op == "close":
                status = int(arg)
                break
            fail = 0
            if arg not in stock:
                fail = 4
            elif op != "give" and stock[arg] == 0:
                fail = 3
            if fail:
                if op == "try":
                    missed += 1
                    continue
                status = fail
                break
            stock[arg] += 1 if op == "give" else -1
            done += 1
            last = arg
        pos += m
        print(f"shift {shift}: done={done} missed={missed} last={last}")
        print(f"exit={status}")


main()
