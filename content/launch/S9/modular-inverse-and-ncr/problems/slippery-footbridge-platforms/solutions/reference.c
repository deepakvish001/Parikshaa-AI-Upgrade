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

/* Platform i is crossed with probability a[i]/b[i]. Write the expected minutes of each question, mod 1000000007. */
void walk_times(int n, const int* a, const int* b, int q, const int* left, const int* right, long long* answers) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long step = 0;
    for (int i = 0; i < n; i++) {
        step = (b[i] + (b[i] - a[i]) * step) % MOD * inverse_of(a[i]) % MOD;
        total[i + 1] = (total[i] + step) % MOD;
    }
    for (int k = 0; k < q; k++) answers[k] = (total[right[k]] - total[left[k]] + MOD) % MOD;
    free(total);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    int* left = (int*)malloc(q * sizeof(int));
    int* right = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &left[k], &right[k]);
    walk_times(n, a, b, q, left, right, answers);
    for (int k = 0; k < q; k++) printf("%lld\n", answers[k]);
    return 0;
}
