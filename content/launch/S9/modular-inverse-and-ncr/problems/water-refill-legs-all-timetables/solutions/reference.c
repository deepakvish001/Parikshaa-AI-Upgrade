#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int total_refills(int n, int k, int L, const int* x) {
    if (k < 2) return 0;
    const long long mod = 1000000007;
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = r;
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    long long total = 0;
    int far = 0;
    for (int j = 0; j < n; j++) {
        while (x[j] - x[far] > L) far++;
        int a = n - 1 - j + far;
        int c = n - 1 - j;
        long long add = k - 1 > a ? 0 : fact[a] * inv[k - 1] % mod * inv[a - k + 1] % mod;
        if (k - 1 <= c) add -= fact[c] * inv[k - 1] % mod * inv[c - k + 1] % mod;
        total = (total + add + mod) % mod;
    }
    free(fact);
    free(inv);
    return (int)total;
}

int main(void) {
    int n, k, L;
    if (scanf("%d %d %d", &n, &k, &L) != 3) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    printf("%d\n", total_refills(n, k, L, x));
    free(x);
    return 0;
}
