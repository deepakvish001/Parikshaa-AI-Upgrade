#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int down(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x < y) - (x > y);
}

long long smallest_bill(int n, long long* p, int k, int m, long long f) {
    qsort(p, n, sizeof(long long), down);
    int top = (long long)k + m < n ? k + m : n;
    long long total = 0, saved = 0;
    for (int i = 0; i < n; i++) total += p[i];
    long long* change = (long long*)malloc((top + 1) * sizeof(long long));
    for (int i = 0; i < top; i++) {
        long long flat = p[i] < f ? p[i] : f;
        saved += flat;
        change[i] = p[i] / 2 - flat;
    }
    qsort(change, top, sizeof(long long), down);
    int least = top - k > 0 ? top - k : 0, most = m < top ? m : top;
    for (int i = 0; i < most; i++)
        if (i < least || change[i] > 0) saved += change[i];
    free(change);
    return total - saved;
}

int main(void) {
    int n, k, m;
    long long f;
    if (scanf("%d %d %d %lld", &n, &k, &m, &f) != 4) return 0;
    long long* p = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    printf("%lld\n", smallest_bill(n, p, k, m, f));
    free(p);
    return 0;
}
