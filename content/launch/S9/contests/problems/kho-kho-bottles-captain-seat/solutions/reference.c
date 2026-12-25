#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}
static long long choose(const long long* fact, const long long* inv, int a, int b) {
    if (b > a) return 0;
    return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
}

int count_plans(int n, int k, int s) {
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    long long total = 0;
    for (int a = 0; a < k; a++) {
        long long left = choose(fact, inv, s - 1, 2 * a + 1);
        long long right = choose(fact, inv, n - s, 2 * (k - 1 - a) + 1);
        total = (total + left * right) % MOD;
    }
    free(fact);
    free(inv);
    return (int)total;
}

int main(void) {
    int n, k, s;
    if (scanf("%d %d %d", &n, &k, &s) != 3) return 0;
    printf("%d\n", count_plans(n, k, s));
    return 0;
}
