#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_long(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* Count the stretches of length >= L whose sum is divisible by m. */
long long bundle_stretches(int n, int L, int m, const int* a) {
    /* key = remainder * 2^20 + position, sorted, so equal remainders lie together in position order. */
    long long* key = (long long*)malloc((n + 1) * sizeof(long long));
    long long rem = 0;
    key[0] = 0;
    for (int i = 0; i < n; i++) {
        rem = ((rem + a[i]) % m + m) % m;
        key[i + 1] = rem * 1048576 + i + 1;
    }
    qsort(key, n + 1, sizeof(long long), compare_long);
    long long total = 0;
    int left = 0;
    for (int right = 0; right <= n; right++) {
        if (key[left] / 1048576 != key[right] / 1048576) left = right;
        int low = left, high = right;
        while (low < high) {
            int mid = (low + high) / 2;
            if (key[mid] <= key[right] - L) low = mid + 1;
            else high = mid;
        }
        total += low - left;
    }
    free(key);
    return total;
}

int main(void) {
    int n, L, m;
    if (scanf("%d %d %d", &n, &L, &m) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", bundle_stretches(n, L, m, a));
    free(a);
    return 0;
}
