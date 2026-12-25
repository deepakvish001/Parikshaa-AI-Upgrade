import sys


def pick_winner(n, k, shape):
    # shape is "row" or "ring". Return "First" or "Second".
    if k == 1:
        first = n % 2 == 1
    elif shape == "row":
        first = True
    else:
        first = n <= k
    return "First" if first else "Second"  # viz: rack


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(pick_winner(int(data[3 * i + 1]), int(data[3 * i + 2]), data[3 * i + 3]))


main()
