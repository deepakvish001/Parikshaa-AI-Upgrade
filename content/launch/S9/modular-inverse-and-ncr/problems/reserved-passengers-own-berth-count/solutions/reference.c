#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_seatings(int n, int b, int m, int k) {
    const long long mod = 1000000007;
    long long* fact = (long long*)malloc((b + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((b + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= b; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[b], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[b] = r;
    for (int i = b; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    int rest = m - k;
    long long total = 0;
    for (int i = 0; i <= rest; i++) {
        long long ways = fact[rest] * inv[i] % mod * inv[rest - i] % mod;
        long long term = ways * fact[b - k - i] % mod;
        total = (total + (i % 2 ? mod - term : term)) % mod;
    }
    long long choose = fact[m] * inv[k] % mod * inv[rest] % mod;
    long long answer = choose * total % mod * inv[b - n] % mod;
    free(fact);
    free(inv);
    return (int)answer;
}

int main(void) {
    int n, b, m, k;
    if (scanf("%d %d %d %d", &n, &b, &m, &k) != 4) return 0;
    printf("%d\n", count_seatings(n, b, m, k));
    return 0;
}
