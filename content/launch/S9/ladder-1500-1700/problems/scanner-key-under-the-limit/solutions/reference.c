#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long value(long long base, const long long* gain, int x) {
    long long total = base;
    for (int b = 0; b < 30; b++)
        if (x >> b & 1) total += gain[b];
    return total;
}

/* Returns the best key from 0 to m and writes its total. */
int best_key(int n, int m, const int* a, long long* out_total) {
    long long gain[30], base = 0;
    for (int i = 0; i < n; i++) base += a[i];
    for (int bit = 0; bit < 30; bit++) {
        long long ones = 0;
        for (int i = 0; i < n; i++) ones += a[i] >> bit & 1;
        gain[bit] = (n - 2 * ones) * (1LL << bit);
    }
    int key = m;
    long long best = value(base, gain, m);
    for (int drop = 0; drop < 30; drop++) {
        if (!(m >> drop & 1)) continue;
        int x = (m >> (drop + 1)) << (drop + 1);
        for (int b = 0; b < drop; b++)
            if (gain[b] > 0) x |= 1 << b;
        long long total = value(base, gain, x);
        if (total > best || (total == best && x < key)) {
            key = x;
            best = total;
        }
    }
    *out_total = best;
    return key;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long total;
    int key = best_key(n, m, a, &total);
    printf("%d %lld\n", key, total);
    free(a);
    return 0;
}
