#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the number of rolls at counter i. Return the number of trips, or -1. */
long long min_trips(int n, const long long* a, long long k) {
    long long total = 0, low = a[0], high = a[0];
    for (int i = 0; i < n; i++) {
        total += a[i];
        if (a[i] < low) low = a[i];
        if (a[i] > high) high = a[i];
    }
    if (n == k) return low == high ? 0 : -1;
    long long first = (total - k * low + n - k - 1) / (n - k);
    if (high > first) first = high;
    for (long long last = first; last < first + k; last++)
        if ((n * last - total) % k == 0) return (n * last - total) / k;
    return -1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long k;
        scanf("%d %lld", &n, &k);
        long long* a = (long long*)malloc(n * sizeof(long long));
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        printf("%lld\n", min_trips(n, a, k));
        free(a);
    }
    return 0;
}
