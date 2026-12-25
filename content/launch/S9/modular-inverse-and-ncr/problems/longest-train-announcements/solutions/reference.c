#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int p = *(const int*)x, q = *(const int*)y;
    return (p > q) - (p < q);
}

/* Return the expected sum of the announced lengths, mod 1000000007. */
long long announced_coaches(int n, int* a) {
    const long long MOD = 1000000007LL;
    long long* inverse = (long long*)malloc((n + 1) * sizeof(long long));
    inverse[1] = 1;
    for (int i = 2; i <= n; i++) inverse[i] = (MOD - MOD / i) * inverse[MOD % i] % MOD;
    qsort(a, n, sizeof(int), by_value);
    long long total = 0, share = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || a[i] != a[i - 1]) share = inverse[n - i];
        total = (total + a[i] * share) % MOD;
    }
    free(inverse);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", announced_coaches(n, a));
    return 0;
}
