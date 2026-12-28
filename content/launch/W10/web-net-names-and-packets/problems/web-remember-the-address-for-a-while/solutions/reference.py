import sys


def main():
    rows = sys.stdin.read().split("\n")
    office, notes = {}, {}
    calls = 0
    out = []
    for row in rows[1:1 + int(rows[0])]:
        event = row.split()
        now, name = int(event[1]), event[2]
        if event[0] == "SET":
            office[name] = (event[3], int(event[4]))
            continue
        if name in notes:
            address, life, since = notes[name]
            age = now - since
            if age < life:
                out.append("%s cache %d" % (address, life - age))
                continue
            del notes[name]
        address, life = office[name]
        calls += 1
        out.append(address + " server")
        if life:
            notes[name] = (address, life, now)
    out.append(str(calls))
    print("\n".join(out))


main()
