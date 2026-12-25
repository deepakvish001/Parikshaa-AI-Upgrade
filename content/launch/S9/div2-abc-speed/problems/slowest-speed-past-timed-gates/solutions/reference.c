#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest whole speed that finishes by minute H, or -1. */
long long min_speed(long long H, int n, const long long* d, const long long* p) {
    long long low = 1, high = 1000000001LL;
    while (low < high) {
        long long v = (low + high) / 2;
        long long t = 0;
        for (int i = 0; i < n; i++) {
            t = (t + p[i] - 1) / p[i] * p[i] + (d[i] + v - 1) / v;
            if (t > H) break;
        }
        if (t <= H) high = v;
        else low = v + 1;
    }
    return low <= 1000000000LL ? low : -1;
}

int main(void) {
    int n;
    long long H;
    if (scanf("%d %lld", &n, &H) != 2) return 0;
    long long* d = (long long*)malloc(n * sizeof(long long));
    long long* p = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    printf("%lld\n", min_speed(H, n, d, p));
    free(d);
    free(p);
    return 0;
}
