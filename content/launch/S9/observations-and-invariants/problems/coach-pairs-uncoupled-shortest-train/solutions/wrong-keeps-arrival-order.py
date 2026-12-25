import sys


def shortest_train(s):
    # Return the shortest train, or an empty string if nothing is left.
    parts = [0]
    for ch in s:
        last = parts[-1]  # viz: coach
        if ch == "a":
            parts[-1] ^= 1
        elif ch == "c":
            parts[-1] ^= 2
        elif last == 0 and len(parts) > 1:
            parts.pop()
        else:
            parts.append(0)
    names = ["", "a", "c", "ca"]
    return "b".join(names[p] for p in parts)


def main():
    s = sys.stdin.readline().strip()
    answer = shortest_train(s)
    print(answer if answer else "-")


main()
