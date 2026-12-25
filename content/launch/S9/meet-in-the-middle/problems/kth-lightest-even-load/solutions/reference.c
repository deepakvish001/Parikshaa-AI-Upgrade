#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* join_shifted(const long long* a, int m, const long long* b, int k, long long add) {
    long long* out = (long long*)malloc(sizeof(long long) * (m + k + 1));
    int i = 0, j = 0;
    for (int p = 0; p < m + k; p++) {
        if (j >= k || (i < m && a[i] <= b[j] + add)) out[p] = a[i++];
        else out[p] = b[j++] + add;
    }
    return out;
}

/* sorted sums of one half: index 0 has an even count of parcels, index 1 an odd count */
static void parity_sums(const long long* w, int m, long long* sums[2], int sizes[2]) {
    sums[0] = (long long*)calloc(1, sizeof(long long));
    sums[1] = (long long*)malloc(sizeof(long long));
    sizes[0] = 1;
    sizes[1] = 0;
    for (int p = 0; p < m; p++) {
        long long* even = join_shifted(sums[0], sizes[0], sums[1], sizes[1], w[p]);
        long long* odd = join_shifted(sums[1], sizes[1], sums[0], sizes[0], w[p]);
        int total = sizes[0] + sizes[1];
        free(sums[0]);
        free(sums[1]);
        sums[0] = even;
        sums[1] = odd;
        sizes[0] = sizes[1] = total;
    }
}
long long kth_load(int n, long long k, const long long* w) {
    long long *left[2], *right[2];
    int ls[2], rs[2];
    parity_sums(w, n / 2, left, ls);
    parity_sums(w + n / 2, n - n / 2, right, rs);
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; i++) hi += w[i];
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        long long count = 0;
        for (int parity = 0; parity < 2; parity++) {
            int j = rs[parity];
            for (int i = 0; i < ls[parity]; i++) {
                while (j > 0 && left[parity][i] + right[parity][j - 1] > mid) j--;
                count += j;
            }
        }
        if (count >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main(void) {
    int n;
    long long k, w[40];
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", kth_load(n, k, w));
    return 0;
}
