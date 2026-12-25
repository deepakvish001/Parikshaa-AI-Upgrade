#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_start(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

/* blocks holds s0 e0 s1 e1 ... Returns the number of starts and writes the earliest (or -1). */
int freight_starts(int n, int t, int d, int* blocks, int* first) {
    qsort(blocks, n, 2 * sizeof(int), by_start);
    int free_at = 1, total = 0;
    *first = -1;
    for (int i = 0; i <= n; i++) {
        int s = i < n ? blocks[2 * i] : t + 1;
        int e = i < n ? blocks[2 * i + 1] : t + 1;
        int gap = s - free_at;
        if (gap >= d) {
            total += gap - d + 1;
            if (*first == -1) *first = free_at;
        }
        if (e + 1 > free_at) free_at = e + 1;
    }
    return total;
}

int main(void) {
    int n, t, d;
    if (scanf("%d %d %d", &n, &t, &d) != 3) return 0;
    int* blocks = (int*)calloc(2 * n + 2, sizeof(int));
    for (int i = 0; i < 2 * n; i++) scanf("%d", &blocks[i]);
    int first;
    int total = freight_starts(n, t, d, blocks, &first);
    printf("%d %d\n", total, first);
    free(blocks);
    return 0;
}
