#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int asked = 0, ROWS, COLS;
int* LEN;

/* 1 if there is a sack in row r, column c, else 0. */
int ask(int r, int c) {
    if (++asked > ROWS + COLS || r < 1 || r > ROWS || c < 1 || c > COLS) {
        printf("Too many questions\n");
        exit(0);
    }
    return c <= LEN[r];
}

/* Returns the largest size and writes the smallest number of rows giving it; 0 and 0 if none. */
long long biggest_block(int R, int C, int* rows) {
    long long best = 0;
    int c = C;
    *rows = 0;
    for (int r = 1; r <= R; r++) {
        while (c > 0 && !ask(r, c)) c--;
        long long area = (long long)r * c;
        if (area > best) {
            best = area;
            *rows = r;
        }
    }
    return best;
}

int main(void) {
    if (scanf("%d %d", &ROWS, &COLS) != 2) return 0;
    LEN = (int*)calloc(ROWS + 1, sizeof(int));
    for (int i = 1; i <= ROWS; i++) scanf("%d", &LEN[i]);
    int rows;
    long long size = biggest_block(ROWS, COLS, &rows);
    printf("%lld %d\n", size, rows);
    free(LEN);
    return 0;
}
