#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    double x = *(const double*)a, y = *(const double*)b;
    return x < y ? -1 : x > y;
}

static int below(const double* sorted, int len, double x, int or_equal) {
    int low = 0, high = len;
    while (low < high) {
        int mid = (low + high) / 2;
        if (sorted[mid] < x || (or_equal && sorted[mid] == x)) low = mid + 1;
        else high = mid;
    }
    return low;
}

double kth_average(int n, int L, long long k, const int* score) {
    double* prefix = (double*)calloc(n + 1, sizeof(double));
    double* sorted = (double*)malloc((n + 1) * sizeof(double));
    int* fen = (int*)malloc((n + 2) * sizeof(int));
    double low = 0.0, high = 1001.0;
    while (high - low > 1e-7) {
        double mid = (low + high) / 2;
        long long total = 0;
        for (int i = 0; i < n; i++) {
            total += score[i];
            prefix[i + 1] = total - mid * (i + 1);
        }
        memcpy(sorted, prefix, (n + 1) * sizeof(double));
        qsort(sorted, n + 1, sizeof(double), by_value);
        memset(fen, 0, (n + 2) * sizeof(int));
        long long many = 0;
        for (int j = L; j <= n; j++) {
            for (int p = below(sorted, n + 1, prefix[j - L], 0) + 1; p <= n + 1; p += p & -p) fen[p]++;
            for (int p = below(sorted, n + 1, prefix[j], 1); p > 0; p &= p - 1) many += fen[p];
        }
        if (many >= k) low = mid;
        else high = mid;
    }
    free(prefix);
    free(sorted);
    free(fen);
    return low;
}

int main(void) {
    int n, L;
    long long k;
    if (scanf("%d %d %lld", &n, &L, &k) != 3) return 0;
    int* score = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &score[i]);
    printf("%.6f\n", kth_average(n, L, k, score));
    free(score);
    return 0;
}
