#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007LL;

static long long power(long long base, long long e) {
    long long out = 1;
    while (e > 0) {
        if (e & 1) out = out * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return out;
}

/* Write into answers the probability that the app users are in [lo[k], hi[k]], mod 1000000007. */
void chances(int n, int a, int b, int q, const int* lo, const int* hi, long long* answers) {
    long long x = a * power(b, MOD - 2) % MOD;
    long long y = (1 - x + MOD) % MOD;
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    long long* xs = (long long*)malloc((n + 1) * sizeof(long long));
    long long* ys = (long long*)malloc((n + 1) * sizeof(long long));
    long long* before = (long long*)calloc(n + 2, sizeof(long long));
    fact[0] = xs[0] = ys[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    for (int i = 1; i <= n; i++) {
        xs[i] = xs[i - 1] * x % MOD;
        ys[i] = ys[i - 1] * y % MOD;
    }
    for (int i = 0; i <= n; i++) {
        long long term = fact[n] * inv[i] % MOD * inv[n - i] % MOD * xs[i] % MOD * ys[n - i] % MOD;
        before[i + 1] = (before[i] + term) % MOD;
    }
    for (int k = 0; k < q; k++) answers[k] = (before[hi[k] + 1] - before[lo[k]] + MOD) % MOD;
    free(fact);
    free(inv);
    free(xs);
    free(ys);
    free(before);
}

int main(void) {
    int n, a, b, q;
    if (scanf("%d %d %d %d", &n, &a, &b, &q) != 4) return 0;
    int* lo = (int*)malloc(q * sizeof(int));
    int* hi = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int k = 0; k < q; k++) scanf("%d %d", &lo[k], &hi[k]);
    chances(n, a, b, q, lo, hi, answers);
    for (int k = 0; k < q; k++) printf("%lld\n", answers[k]);
    return 0;
}
