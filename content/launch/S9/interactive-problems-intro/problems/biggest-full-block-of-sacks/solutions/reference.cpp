#include <bits/stdc++.h>
using namespace std;

int asked = 0, ROWS, COLS;
vector<int> LEN;

// 1 if there is a sack in row r, column c, else 0.
int ask(int r, int c) {
    if (++asked > ROWS + COLS || r < 1 || r > ROWS || c < 1 || c > COLS) {
        printf("Too many questions\n");
        exit(0);
    }
    return c <= LEN[r];
}

// Return {largest size, smallest number of rows giving it}, or {0, 0}.
pair<long long, int> biggestBlock(int R, int C) {
    long long best = 0;
    int rows = 0, c = C;
    for (int r = 1; r <= R; r++) {
        while (c > 0 && !ask(r, c)) c--;
        long long area = (long long)r * c;  // viz: row
        if (area > best) {
            best = area;
            rows = r;
        }
    }
    return {best, rows};
}

int main() {
    scanf("%d %d", &ROWS, &COLS);
    LEN.assign(ROWS + 1, 0);
    for (int i = 1; i <= ROWS; i++) scanf("%d", &LEN[i]);
    auto [size, rows] = biggestBlock(ROWS, COLS);
    printf("%lld %d\n", size, rows);
    return 0;
}
