#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int total_longest(int n, int S) {
    const long long mod = 1000000007;
    int size = n + S;
    long long* fact = (long long*)malloc((size + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((size + 1) * sizeof(long long));
    long long* rest = (long long*)malloc((S + 1) * sizeof(long long));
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
    for (int r = 0; r <= S; r++) rest[r] = fact[r + n - 1] * inv[r] % mod * inv[n - 1] % mod;
    long long total = 0;
    int top = n < S ? n : S;
    for (int j = 1; j <= top; j++) {
        long long ways = fact[n] * inv[j] % mod * inv[n - j] % mod;
        long long inside = 0;
        for (int r = S - j; r >= 0; r -= j) inside = (inside + rest[r]) % mod;
        total = (total + (j % 2 ? ways : mod - ways) * inside) % mod;
    }
    free(fact);
    free(inv);
    free(rest);
    return (int)total;
}

int main(void) {
    int n, S;
    if (scanf("%d %d", &n, &S) != 2) return 0;
    printf("%d\n", total_longest(n, S));
    return 0;
}
