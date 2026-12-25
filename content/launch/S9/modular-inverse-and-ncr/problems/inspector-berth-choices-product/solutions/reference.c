#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007LL;

static long long inverse_of(long long base) {
    long long e = MOD - 2, out = 1;
    while (e > 0) {
        if (e & 1) out = out * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return out;
}

/* coach[k] (1-based) gets value[k] free berths. Write the q answers into answers. */
void plan_counts(int n, int* a, int q, const int* coach, const int* value, long long* answers) {
    long long product = 1;
    int zeros = 0;
    for (int j = 0; j < n; j++) {
        if (a[j] == 0) zeros++;
        else product = product * a[j] % MOD;
    }
    for (int k = 0; k < q; k++) {
        int i = coach[k] - 1, v = value[k], old = a[i];
        if (old == 0) zeros--;
        else product = product * inverse_of(old) % MOD;
        if (v == 0) zeros++;
        else product = product * v % MOD;
        a[i] = v;
        answers[k] = zeros ? 0 : product;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* coach = (int*)malloc(q * sizeof(int));
    int* value = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &coach[k], &value[k]);
    plan_counts(n, a, q, coach, value, answers);
    for (int k = 0; k < q; k++) printf("%lld\n", answers[k]);
    return 0;
}
