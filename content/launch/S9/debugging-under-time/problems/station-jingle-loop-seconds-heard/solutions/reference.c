#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long heard(long long x, int j, const long long* before, const long long* len, long long period) {
    long long rest = x % period - before[j - 1];
    if (rest < 0) rest = 0;
    if (rest > len[j - 1]) rest = len[j - 1];
    return x / period * len[j - 1] + rest;
}

/* ask holds l r j three at a time. Write the q answers into answers. */
void loop_seconds(int n, const long long* len, int q, const long long* ask, long long* answers) {
    long long* before = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + len[i];
    long long period = before[n];
    for (int i = 0; i < q; i++) {
        int j = (int)ask[3 * i + 2];
        answers[i] = heard(ask[3 * i + 1], j, before, len, period) - heard(ask[3 * i] - 1, j, before, len, period);
    }
    free(before);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* len = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &len[i]);
    long long* ask = (long long*)malloc(3 * q * sizeof(long long));
    for (int i = 0; i < 3 * q; i++) scanf("%lld", &ask[i]);
    long long* answers = (long long*)malloc(q * sizeof(long long));
    loop_seconds(n, len, q, ask, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    free(len);
    free(ask);
    free(answers);
    return 0;
}
