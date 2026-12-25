import sys


def main():
    lines = sys.stdin.read().split("\n")
    lists = {}
    seen = []
    for i in range(1, int(lines[0]) + 1):
        command, train, *names = lines[i].split(",")
        if command == "book":
            if train not in seen:
                seen.append(train)
            current = lists.setdefault(train, [])
            for name in names:
                if name not in current:
                    current.append(name)
            print(train, len(current))
        elif command == "cancel":
            current = lists.setdefault(train, [])
            for name in names:
                if name in current:
                    current.remove(name)
            print(train, len(current))
        else:
            print(",".join(lists.get(train, [])) or "EMPTY")
    for train in seen:
        print(train, len(lists[train]))


main()
