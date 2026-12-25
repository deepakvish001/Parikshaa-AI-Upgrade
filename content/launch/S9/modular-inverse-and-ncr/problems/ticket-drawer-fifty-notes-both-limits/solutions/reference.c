#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_queues(int a, int b, int s, int c) {
    if (s + a - b < 0 || s + a - b > c) return 0;
    const long long mod = 1000000007;
    int n = a + b;
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], e = mod - 2, p = 1;
    while (e > 0) {
        if (e & 1) p = p * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = p;
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    int step = c + 2;
    long long total = 0;
    for (int side = 0; side < 2; side++) {
        int first = side == 0 ? a : b - s - 1;
        for (int r = ((first % step) + step) % step; r <= n; r += step) {
            long long term = fact[n] * inv[r] % mod * inv[n - r] % mod;
            total = (total + (side == 0 ? term : mod - term)) % mod;
        }
    }
    free(fact);
    free(inv);
    return (int)total;
}

int main(void) {
    int a, b, s, c;
    if (scanf("%d %d %d %d", &a, &b, &s, &c) != 4) return 0;
    printf("%d\n", count_queues(a, b, s, c));
    return 0;
}
