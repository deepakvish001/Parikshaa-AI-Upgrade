import sys


def main():
    data = sys.stdin.read().split()
    memo = {}

    def wins(state):
        if state not in memo:
            found = False
            for i in range(len(state)):
                for j in range(i + 1, len(state)):
                    if (state[i] + state[j]) % 2 == 0:
                        rest = [x for k, x in enumerate(state) if k != i and k != j]
                        if not wins(tuple(sorted(rest + [state[i] + state[j]]))):
                            found = True
                            break
                if found:
                    break
            memo[state] = found
        return memo[state]

    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        print("Aman" if wins(tuple(sorted(int(x) for x in data[at + 1:at + 1 + n]))) else "Meher")
        at += 1 + n


main()
