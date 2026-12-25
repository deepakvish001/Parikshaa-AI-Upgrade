#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_loss(const void* x, const void* y) {
    long long p = ((const long long*)x)[0], q = ((const long long*)y)[0];
    return (p < q) - (p > q);
}

/* people[2*i] is b of volunteer i and people[2*i+1] is a. */
long long most_blood(int n, long long* people, int k) {
    qsort(people, n, 2 * sizeof(long long), by_loss);
    long long* best = (long long*)malloc((k + 1) * sizeof(long long));
    for (int t = 0; t <= k; t++) best[t] = -1000000000000000000LL;
    best[0] = 0;
    for (int i = 0; i < n; i++) {
        long long loss = people[2 * i], gain = people[2 * i + 1];
        for (int t = k; t > 0; t--) {
            long long value = best[t - 1] + gain - loss * (t - 1);
            if (value > best[t]) best[t] = value;
        }
    }
    long long top = best[k];
    free(best);
    return top;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* people = (long long*)malloc(2 * n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &people[2 * i + 1], &people[2 * i]);
    printf("%lld\n", most_blood(n, people, k));
    free(people);
    return 0;
}
