#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int p = *(const int*)x, q = *(const int*)y;
    return (p > q) - (p < q);
}

/* replaces codes by all codes after one more station; undo walks the station backwards */
static void step(int* codes, int* size, int add, int mix, int undo) {
    int mask = (1 << 30) - 1;
    int m = *size;
    for (int k = 0; k < m; k++) {
        int x = codes[k];
        codes[k] = (int)((undo ? (long long)x - add : (long long)x + add) & mask);
        codes[m + k] = x ^ mix;
    }
    *size = m * 2;
}
long long count_settings(int n, int s, int t, const int* a, const int* b) {
    int half = n / 2;
    int* front = (int*)malloc(sizeof(int) << half);
    int* back = (int*)malloc(sizeof(int) << (n - half));
    int fs = 1, bs = 1;
    front[0] = s;
    back[0] = t;
    for (int i = 0; i < half; i++) step(front, &fs, a[i], b[i], 0);
    for (int i = n - 1; i >= half; i--) step(back, &bs, a[i], b[i], 1);
    qsort(front, fs, sizeof(int), by_value);
    qsort(back, bs, sizeof(int), by_value);
    long long total = 0;
    int i = 0;
    for (int k = 0; k < bs; ) {
        int y = back[k];
        long long same = 0, found = 0;
        while (k < bs && back[k] == y) { k++; same++; }
        while (i < fs && front[i] < y) i++;
        while (i < fs && front[i] == y) { i++; found++; }
        total += same * found;
    }
    free(front);
    free(back);
    return total;
}

int main(void) {
    int n, s, t, a[40], b[40];
    if (scanf("%d %d %d", &n, &s, &t) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    printf("%lld\n", count_settings(n, s, t, a, b));
    return 0;
}
