#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of heavy x with L <= x <= R. */
int heavy_count(long long L, long long R) {
    long long limit = 1;
    while ((limit + 1) * (limit + 1) <= R) limit++;
    int size = (int)(R - L + 1);
    long long* rest = (long long*)malloc(size * sizeof(long long));
    long long* largest = (long long*)calloc(size, sizeof(long long));
    char* composite = (char*)calloc(limit + 1, 1);
    for (int i = 0; i < size; i++) rest[i] = L + i;
    for (long long p = 2; p <= limit; p++) {
        if (composite[p]) continue;
        for (long long m = p * p; m <= limit; m += p) composite[m] = 1;
        for (long long i = (p - L % p) % p; i < size; i += p) {
            largest[i] = p;
            while (rest[i] % p == 0) rest[i] /= p;
        }
    }
    int total = 0;
    for (int i = 0; i < size; i++) {
        long long x = L + i;
        long long top = rest[i] > 1 ? rest[i] : largest[i];
        if (top > 0 && top > x / top) total++;
    }
    free(rest);
    free(largest);
    free(composite);
    return total;
}

int main(void) {
    long long L, R;
    if (scanf("%lld %lld", &L, &R) != 2) return 0;
    printf("%d\n", heavy_count(L, R));
    return 0;
}
