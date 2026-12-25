import sys


def main():
    st = list(sys.stdin.readline().strip())
    while True:
        last = {}
        found = None
        for i, ch in enumerate(st):
            if ch == "b":
                if "b" in last and last["b"] == i - 1:
                    found = (i - 1, i)
                    break
                last = {"b": i}
            elif ch in last:
                found = (last[ch], i)
                break
            else:
                last[ch] = i
        if found is None:
            break
        del st[found[1]]
        del st[found[0]]
    out = "".join(st).replace("ca", "ac")
    print(out or "-")


main()
