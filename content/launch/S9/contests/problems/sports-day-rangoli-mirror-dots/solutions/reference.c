#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int y, x; } Dot;
static int by_row(const void* a, const void* b) { int p = ((const Dot*)a)->y, q = ((const Dot*)b)->y; return (p > q) - (p < q); }

/* Dot i is at (x[i], y[i]), for i = 0..n-1. Return the fewest dots to add. */
int dots_to_add(int n, const int* x, const int* y) {
    Dot* dot = (Dot*)malloc(n * sizeof(Dot));
    for (int i = 0; i < n; i++) {
        dot[i].x = x[i];
        dot[i].y = y[i];
    }
    qsort(dot, n, sizeof(Dot), by_row);
    int* sums = (int*)malloc((size_t)n * n * sizeof(int));
    int total = 0;
    for (int from = 0, to = 0; from < n; from = to) {
        while (to < n && dot[to].y == dot[from].y) to++;
        for (int i = from; i < to; i++)
            for (int j = from; j < to; j++) sums[total++] = dot[i].x + dot[j].x;
    }
    int* other = (int*)malloc((size_t)total * sizeof(int));
    static int seen[65536];
    for (int shift = 0; shift < 32; shift += 16) {
        memset(seen, 0, sizeof(seen));
        for (int i = 0; i < total; i++) seen[(((unsigned)sums[i] ^ 0x80000000u) >> shift) & 65535]++;
        for (int k = 1; k < 65536; k++) seen[k] += seen[k - 1];
        for (int i = total - 1; i >= 0; i--) other[--seen[(((unsigned)sums[i] ^ 0x80000000u) >> shift) & 65535]] = sums[i];
        int* swap = sums;
        sums = other;
        other = swap;
    }
    free(other);
    int best = 0, run = 0;
    for (int i = 0; i < total; i++) {
        run = (i > 0 && sums[i] == sums[i - 1]) ? run + 1 : 1;
        if (run > best) best = run;
    }
    free(dot);
    free(sums);
    return n - best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%d\n", dots_to_add(n, x, y));
    free(x);
    free(y);
    return 0;
}
