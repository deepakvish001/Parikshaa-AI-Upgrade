import sys


def main():
    rows = sys.stdin.read().split("\n")
    shelves = {}
    boxes = {}
    for row in rows[1:int(rows[0]) + 1]:
        f = row.split(" ", 3)
        cmd = f[0]
        if cmd == "put":
            shelves.setdefault(f[1], {})[f[2]] = f[3]
        elif cmd == "pack":
            records = shelves.get(f[1], {})
            if not records:
                print(f"pack {f[2]}: nothing")
                continue
            boxes[f[2]] = {(f[1], name): text for name, text in records.items()}
            print(f"pack {f[2]}: {len(records)}")
            shelves[f[1]] = {}
        elif cmd == "open":
            if f[1] not in boxes:
                print(f"open {f[1]}: missing")
                continue
            back = 0
            for (shelf, name), text in boxes[f[1]].items():
                here = shelves.setdefault(shelf, {})
                if name not in here:
                    here[name] = text
                    back += 1
            print(f"open {f[1]}: {back}")
        elif cmd == "list":
            if f[1] not in boxes:
                print(f"list {f[1]}: missing")
                continue
            print(f"list {f[1]}: " + " ".join(f"{s}/{n}" for s, n in sorted(boxes[f[1]])))
        else:
            records = shelves.get(f[1], {})
            if not records:
                print(f"show {f[1]}: empty")
            for name in sorted(records):
                print(f"{name}: {records[name]}")


main()
