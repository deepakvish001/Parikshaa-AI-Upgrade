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
    // TODO: your code here
    return {0, 0};
}

int main() {
    scanf("%d %d", &ROWS, &COLS);
    LEN.assign(ROWS + 1, 0);
    for (int i = 1; i <= ROWS; i++) scanf("%d", &LEN[i]);
    // call biggestBlock(ROWS, COLS) and print
    return 0;
}
