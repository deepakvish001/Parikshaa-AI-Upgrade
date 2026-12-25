#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007LL;

static long long inverse_of(long long base) {
    long long e = MOD - 2, out = 1;
    base %= MOD;
    while (e > 0) {
        if (e & 1) out = out * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return out;
}

/* left[k] and right[k] are the block of draw k (1-based). Write the q answers into answers. */
void same_coach(int n, const int* c, int q, const int* left, const int* right, long long* answers) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* square = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        total[i + 1] = total[i] + c[i];
        square[i + 1] = square[i] + (long long)c[i] * c[i];
    }
    for (int k = 0; k < q; k++) {
        long long t = total[right[k]] - total[left[k] - 1];
        long long s = square[right[k]] - square[left[k] - 1];
        if (t < 2) answers[k] = -1;
        else answers[k] = (s - t) % MOD * inverse_of(t * (t - 1)) % MOD;
    }
    free(total);
    free(square);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    int* left = (int*)malloc(q * sizeof(int));
    int* right = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &left[k], &right[k]);
    same_coach(n, c, q, left, right, answers);
    for (int k = 0; k < q; k++) printf("%lld\n", answers[k]);
    return 0;
}
