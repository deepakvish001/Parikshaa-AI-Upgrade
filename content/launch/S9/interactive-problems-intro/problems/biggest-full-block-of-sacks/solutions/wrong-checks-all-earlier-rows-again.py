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
    best, rows = 0, 0
    c = C
    lengths = []
    for r in range(1, R + 1):
        while c > 0 and not ask(r, c):
            c -= 1
        lengths.append(c)
        best, rows = 0, 0
        for k, width in enumerate(lengths, 1):
            if k * width > best:
                best, rows = k * width, k
    return best, rows


def main():
    global ROWS, COLS, LEN
    data = sys.stdin.read().split()
    ROWS, COLS = int(data[0]), int(data[1])
    LEN = [0] + [int(x) for x in data[2:]]
    print(*biggest_block(ROWS, COLS))


main()
