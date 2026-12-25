#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_close(int n, int k) {
    const long long mod = 1000000007;
    int size = 2 * n;
    long long* fact = (long long*)malloc((size + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((size + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= size; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[size], e = mod - 2, p = 1;
    while (e > 0) {
        if (e & 1) p = p * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[size] = p;
    for (int i = size; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    long long total = 0;
    for (int j = k; j <= n; j++) {
        long long chains = fact[2 * n - j] * inv[j] % mod * inv[2 * n - 2 * j] % mod;
        long long pick = fact[j] * inv[k] % mod * inv[j - k] % mod;
        long long term = chains * fact[n - j] % mod * pick % mod;
        total = (total + ((j - k) % 2 ? mod - term : term)) % mod;
    }
    free(fact);
    free(inv);
    return (int)total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    printf("%d\n", count_close(n, k));
    return 0;
}
