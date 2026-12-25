import sys


def main():
    data = sys.stdin.read().split()
    seen = [1, 0]
    par = wins = 0
    for x in data[1:]:
        par ^= int(x) % 2
        wins += seen[par ^ 1]
        seen[par] += 1
    print(wins)


main()
