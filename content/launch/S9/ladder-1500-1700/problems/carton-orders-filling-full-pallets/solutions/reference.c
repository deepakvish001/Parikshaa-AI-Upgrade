#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int a, int b) {
    while (b) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

/* Fills value[] and many[] with the different gcds with k and how often each comes. */
static int group(const int* values, int n, int k, int* value, long long* many) {
    int* g = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) g[i] = common(values[i], k);
    qsort(g, n, sizeof(int), by_value);
    int size = 0;
    for (int i = 0; i < n; i++) {
        if (size == 0 || value[size - 1] != g[i]) {
            value[size] = g[i];
            many[size++] = 0;
        }
        many[size - 1]++;
    }
    free(g);
    return size;
}

long long count_choices(int n, int k, const int* a, const int* b, const int* c) {
    static int va[2000], vb[2000], vc[2000], divisor[2000];
    static long long ma[2000], mb[2000], mc[2000], multiples[2000];
    int na = group(a, n, k, va, ma), nb = group(b, n, k, vb, mb), nc = group(c, n, k, vc, mc);
    int nd = 0;
    for (int p = 1; (long long)p * p <= k; p++) {
        if (k % p) continue;
        divisor[nd++] = p;
        if (p != k / p) divisor[nd++] = k / p;
    }
    qsort(divisor, nd, sizeof(int), by_value);
    for (int d = 0; d < nd; d++) {
        multiples[d] = 0;
        for (int i = 0; i < nc; i++)
            if (vc[i] % divisor[d] == 0) multiples[d] += mc[i];
    }
    long long total = 0;
    for (int i = 0; i < na; i++) {
        for (int j = 0; j < nb; j++) {
            int have = va[i] * common(vb[j], k / va[i]);
            int missing = k / have;
            int* at = (int*)bsearch(&missing, divisor, nd, sizeof(int), by_value);
            total += ma[i] * mb[j] * multiples[at - divisor];
        }
    }
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", count_choices(n, k, a, b, c));
    free(a);
    free(b);
    free(c);
    return 0;
}
