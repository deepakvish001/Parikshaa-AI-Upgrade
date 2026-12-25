#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* subset_sums(const int* d, int m) {
    long long* sums = (long long*)calloc((size_t)1 << m, sizeof(long long));
    long long* merged = (long long*)calloc((size_t)1 << m, sizeof(long long));
    int size = 1;
    for (int p = 0; p < m; p++) {
        int a = 0, b = 0;
        for (int k = 0; k < size * 2; k++) {
            if (b >= size || (a < size && sums[a] <= sums[b] + d[p])) merged[k] = sums[a++];
            else merged[k] = sums[b++] + d[p];
        }
        long long* other = sums;
        sums = merged;
        merged = other;
        size *= 2;
    }
    free(merged);
    return sums;
}
long long count_plans(int n, long long X, long long Y, const int* d) {
    long long whole = 0;
    for (int i = 0; i < n; i++) whole += d[i];
    int half = n / 2;
    long long* left = subset_sums(d, half);
    long long* right = subset_sums(d + half, n - half);
    int ls = 1 << half, rs = 1 << (n - half);
    long long ways[2] = {0, 0};
    long long targets[2] = {X + Y, X - Y};
    for (int k = 0; k < 2; k++) {
        long long target = targets[k];
        if (llabs(target) <= whole && (whole + target) % 2 == 0) {
            long long need = (whole + target) / 2;
            int low = rs, high = rs;
            for (int i = 0; i < ls; i++) {
                while (low > 0 && right[low - 1] >= need - left[i]) low--;
                while (high > 0 && right[high - 1] > need - left[i]) high--;
                ways[k] += high - low;
            }
        }
    }
    free(left);
    free(right);
    return ways[0] * ways[1];
}

int main(void) {
    int n, d[40];
    long long X, Y;
    if (scanf("%d %lld %lld", &n, &X, &Y) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    printf("%lld\n", count_plans(n, X, Y, d));
    return 0;
}
