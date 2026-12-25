#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Patient i arrives at a[i] and needs d[i] minutes. Returns the minute and writes the patient from 1. */
long long earliest_close(int n, const long long* a, const long long* d, int* who) {
    long long* value = (long long*)malloc(n * sizeof(long long));
    long long* after = (long long*)malloc((n + 1) * sizeof(long long));
    long long rest = 0;
    after[n] = 0;
    for (int i = n - 1; i >= 0; i--) {
        rest += d[i];
        value[i] = a[i] + rest;
        after[i] = after[i + 1] > value[i] ? after[i + 1] : value[i];
    }
    long long best = 0x7fffffffffffffffLL, before = -1000000000000000000LL;
    for (int j = 0; j < n; j++) {
        long long close = before - d[j] > after[j + 1] ? before - d[j] : after[j + 1];
        if (close < best) {
            best = close;
            *who = j + 1;
        }
        if (value[j] > before) before = value[j];
    }
    free(value);
    free(after);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* d = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &a[i], &d[i]);
    int who;
    long long minute = earliest_close(n, a, d, &who);
    printf("%lld %d\n", minute, who);
    return 0;
}
