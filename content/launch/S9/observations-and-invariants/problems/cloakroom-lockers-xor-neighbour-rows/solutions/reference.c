#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the code of the i-th locker. Returns the number of reachable rows modulo 1000000007. */
long long count_rows(int n, const int* a) {
    const long long mod = 1000000007;
    int* times = (int*)calloc(1 << 20, sizeof(int));
    int prefix = 0;
    long long ways = 1, repeats = 1;
    for (int i = 0; i + 1 < n; i++) {
        prefix ^= a[i];
        int now = ++times[prefix];
        ways = ways * (i + 1) % mod;
        repeats = repeats * now % mod;
    }
    free(times);
    long long result = ways, base = repeats, e = mod - 2;
    while (e > 0) {
        if (e & 1) result = result * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    return result;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_rows(n, a));
    free(a);
    return 0;
}
