#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

static int below(const int* a, int n, long long x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

long long fair_trios(int n, const int* l, const int* r) {
    int* starts = (int*)malloc(n * sizeof(int));
    int* ends = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        starts[i] = l[i];
        ends[i] = r[i];
    }
    qsort(starts, n, sizeof(int), by_value);
    qsort(ends, n, sizeof(int), by_value);
    long long mixed = 0;
    for (int i = 0; i < n; i++) {
        long long before = below(ends, n, l[i]);
        long long after = n - below(starts, n, r[i] + 1LL);
        long long d = n - 1 - before - after;
        mixed += d * (n - 1 - d);
    }
    free(starts);
    free(ends);
    return (long long)n * (n - 1) * (n - 2) / 6 - mixed / 2;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%lld\n", fair_trios(n, l, r));
    free(l);
    free(r);
    return 0;
}
