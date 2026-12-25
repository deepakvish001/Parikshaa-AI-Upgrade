#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007LL;
#define TOP 200005
static long long fact[TOP], inv[TOP];

static long long choose(long long x, long long y) {
    if (x < 0 || y > x) return 0;
    return fact[x] * inv[y] % MOD * inv[x - y] % MOD;
}

/* One plan per index, q plans. Write the counts modulo 1000000007 into answers. */
void layouts(int q, const int* l, const int* r, const int* k, const int* d, long long* answers) {
    fact[0] = 1;
    for (int i = 1; i < TOP; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[TOP - 1], e = MOD - 2, out = 1;
    while (e > 0) {
        if (e & 1) out = out * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    inv[TOP - 1] = out;
    for (int i = TOP - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    for (int j = 0; j < q; j++) {
        long long shift = (long long)(k[j] - 1) * d[j];
        long long low = l[j] - shift, high = r[j] - shift;
        answers[j] = (choose(high + 1, k[j] + 1) - choose(low, k[j] + 1) + MOD) % MOD;
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* k = (int*)malloc(q * sizeof(int));
    int* d = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int j = 0; j < q; j++) scanf("%d %d %d %d", &l[j], &r[j], &k[j], &d[j]);
    layouts(q, l, r, k, d, answers);
    for (int j = 0; j < q; j++) printf("%lld\n", answers[j]);
    return 0;
}
