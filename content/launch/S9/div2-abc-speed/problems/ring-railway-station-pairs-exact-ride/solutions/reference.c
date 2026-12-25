#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y ? 1 : 0;
}
/* gap[i] is the track after station i + 1. Return the number of pairs. */
long long exact_ride_pairs(int n, long long d, const int* gap) {
    long long total = 0;
    long long* places = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        places[i] = total;
        total += gap[i];
    }
    long long pairs = 0;
    if (2 * d <= total) {
        for (int i = 0; i < n; i++) {
            long long want = (places[i] + d) % total;
            if (bsearch(&want, places, n, sizeof(long long), by_value)) pairs++;
        }
        if (2 * d == total) pairs /= 2;
    }
    free(places);
    return pairs;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    int* gap = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &gap[i]);
    printf("%lld\n", exact_ride_pairs(n, d, gap));
    free(gap);
    return 0;
}
