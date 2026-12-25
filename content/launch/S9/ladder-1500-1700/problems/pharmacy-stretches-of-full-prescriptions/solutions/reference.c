#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_key(const void* a, const void* b) {
    return memcmp(a, b, 8 * sizeof(long long));
}

/* Returns the number of clean stretches. */
long long count_stretches(int n, int k, const int* w, const int* a) {
    long long (*keys)[8] = calloc(n + 1, sizeof(*keys));
    long long have[8] = {0};
    for (int i = 0; i < n; i++) {
        have[a[i] - 1]++;
        long long full = have[0] / w[0];
        for (int j = 0; j < k; j++) keys[i + 1][j] = have[j] - full * w[j];
    }
    qsort(keys, n + 1, sizeof(*keys), by_key);
    long long total = 0, run = 0;
    for (int i = 1; i <= n; i++) {
        run = by_key(keys[i], keys[i - 1]) == 0 ? run + 1 : 0;
        total += run;
    }
    free(keys);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int w[8];
    for (int i = 0; i < k; i++) scanf("%d", &w[i]);
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_stretches(n, k, w, a));
    free(a);
    return 0;
}
