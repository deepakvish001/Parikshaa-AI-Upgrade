#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_drop(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a < b ? 1 : a > b ? -1 : 0;
}
/* Return the largest total for exactly k drills. */
long long best_training(int n, const int* v, const int* d, int k) {
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* best = (long long*)malloc((k + 1) * sizeof(long long));
    for (int i = 0; i < n; i++) a[i] = d[i] * 10000000LL + v[i];
    qsort(a, n, sizeof(long long), by_drop);
    for (int j = 0; j <= k; j++) best[j] = -1000000000000000000LL;
    best[0] = 0;
    int taken = 0;
    for (int i = 0; i < n; i++) {
        long long drop = a[i] / 10000000LL, value = a[i] % 10000000LL;
        if (taken < k) taken++;
        for (int j = taken; j > 0; j--) {
            long long score = best[j - 1] + value - drop * (j - 1);
            if (score > best[j]) best[j] = score;
        }
    }
    long long answer = best[k];
    free(a);
    free(best);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* v = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &v[i], &d[i]);
    printf("%lld\n", best_training(n, v, d, k));
    free(v);
    free(d);
    return 0;
}
