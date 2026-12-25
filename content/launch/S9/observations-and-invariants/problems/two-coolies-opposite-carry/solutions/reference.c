#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i], b[i] are the bags of coach i now and wanted. Return the cost, or -1. */
long long solo_carries(int n, const long long* a, const long long* b) {
    long long total = 0, shift = 0;
    for (long long i = 0; i < n; i++) {
        total += b[i] - a[i];
        shift = ((shift + i * (b[i] - a[i])) % n + n) % n;
    }
    if (total != 0) return -1;
    return shift < n - shift ? shift : n - shift;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    printf("%lld\n", solo_carries(n, a, b));
    free(a);
    free(b);
    return 0;
}
