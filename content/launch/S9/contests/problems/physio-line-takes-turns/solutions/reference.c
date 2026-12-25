#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}
/* Return the smallest sum of finishing minutes, or -1. */
long long total_finish(int n, int* a, int m, int* b) {
    if (n > m + 1 || m > n + 1) return -1;
    qsort(a, n, sizeof(int), by_value);
    qsort(b, m, sizeof(int), by_value);
    long long sa = 0, sb = 0;
    for (int i = 0; i < n; i++) sa += a[i];
    for (int i = 0; i < m; i++) sb += b[i];
    if (m > n || (m == n && sb < sa)) {
        int* t = a;
        a = b;
        b = t;
    }
    long long clock = 0, total = 0;
    for (int i = 0; i < n + m; i++) {
        clock += i % 2 == 0 ? a[i / 2] : b[i / 2];
        total += clock;
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    printf("%lld\n", total_finish(n, a, m, b));
    free(a);
    free(b);
    return 0;
}
