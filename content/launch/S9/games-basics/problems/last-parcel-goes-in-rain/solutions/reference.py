import sys


def best_take(n, k):
    # Return the winning first take, or 0 if there is none.
    return (n - 1) % (k + 1)  # viz: pile


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(best_take(int(data[2 * i + 1]), int(data[2 * i + 2])))


main()
