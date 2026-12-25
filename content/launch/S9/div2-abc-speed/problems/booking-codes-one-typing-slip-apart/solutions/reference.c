#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y ? 1 : 0;
}

static long long equal_pairs(long long* a, int n) {
    qsort(a, n, sizeof(long long), by_value);
    long long pairs = 0, run = 0;
    for (int i = 0; i < n; i++) {
        run = (i > 0 && a[i] == a[i - 1]) ? run + 1 : 0;
        pairs += run;
    }
    return pairs;
}

static int first_at_least(const long long* a, int n, long long key) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
/* Every code has k characters. Return the number of pairs one slip apart. */
long long slip_pairs(int n, int k, char codes[][9]) {
    long long power[9] = {1};
    for (int p = 1; p <= k; p++) power[p] = power[p - 1] * 37;
    long long* value = (long long*)malloc(n * sizeof(long long));
    long long* sorted = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        value[i] = 0;
        for (int p = 0; p < k; p++) {
            char c = codes[i][p];
            int digit = c <= '9' ? c - '0' + 1 : c - 'A' + 11;
            value[i] += digit * power[p];
        }
        sorted[i] = value[i];
    }
    long long equal = equal_pairs(sorted, n);
    long long swaps = 0;
    for (int i = 0; i < n; i++) {
        for (int p = 0; p + 1 < k; p++) {
            long long a = value[i] / power[p] % 37, b = value[i] / power[p + 1] % 37;
            if (a == b) continue;
            long long other = value[i] + (b - a) * power[p] + (a - b) * power[p + 1];
            swaps += first_at_least(sorted, n, other + 1) - first_at_least(sorted, n, other);
        }
    }
    long long total = swaps / 2;
    long long* blank = (long long*)malloc(n * sizeof(long long));
    for (int p = 0; p < k; p++) {
        for (int i = 0; i < n; i++) blank[i] = value[i] - value[i] / power[p] % 37 * power[p];
        total += equal_pairs(blank, n) - equal;
    }
    free(value);
    free(sorted);
    free(blank);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char (*codes)[9] = malloc(n * sizeof *codes);
    for (int i = 0; i < n; i++) scanf("%8s", codes[i]);
    printf("%lld\n", slip_pairs(n, k, codes));
    free(codes);
    return 0;
}
