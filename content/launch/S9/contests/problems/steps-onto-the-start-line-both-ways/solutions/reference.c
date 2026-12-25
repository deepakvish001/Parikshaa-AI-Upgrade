#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long floor_div(long long a, long long b) {
    return a / b - (a % b < 0 ? 1 : 0);
}

long long line_touches(int n, int L, const int* moves) {
    long long at = 0, beeps = 0;
    for (int i = 0; i < n; i++) {
        long long to = at + moves[i];
        if (moves[i] > 0) beeps += floor_div(to, L) - floor_div(at, L);
        else beeps += floor_div(at - 1, L) - floor_div(to - 1, L);
        at = to;
    }
    return beeps;
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    int* moves = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &moves[i]);
    printf("%lld\n", line_touches(n, L, moves));
    free(moves);
    return 0;
}
