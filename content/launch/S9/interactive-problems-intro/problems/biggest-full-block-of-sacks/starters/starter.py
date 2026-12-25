import sys


asked = 0
ROWS = COLS = 0
LEN = []


def ask(r, c):
    # 1 if there is a sack in row r, column c, else 0.
    global asked
    asked += 1
    if asked > ROWS + COLS or not (1 <= r <= ROWS and 1 <= c <= COLS):
        print("Too many questions")
        sys.exit(0)
    return 1 if c <= LEN[r] else 0


def biggest_block(R, C):
    # Return (largest size, smallest number of rows giving it), or (0, 0).
    # TODO: your code here
    return 0, 0


def main():
    global ROWS, COLS, LEN
    data = sys.stdin.read().split()
    ROWS, COLS = int(data[0]), int(data[1])
    LEN = [0] + [int(x) for x in data[2:]]
    # call biggest_block(ROWS, COLS) and print
    pass


main()
