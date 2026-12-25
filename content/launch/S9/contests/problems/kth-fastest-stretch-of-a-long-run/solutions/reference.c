#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* number of pairs i < j with q[j] <= q[i]; q and other are both used as space */
static long long count_pairs(double* q, double* other, int size) {
    long long count = 0;
    for (int width = 1; width < size; width *= 2) {
        for (int lo = 0; lo < size; lo += 2 * width) {
            int mid = lo + width < size ? lo + width : size;
            int hi = lo + 2 * width < size ? lo + 2 * width : size;
            int i = lo, j = mid, out = lo;
            while (i < mid && j < hi) {
                if (q[i] < q[j]) {
                    other[out++] = q[i++];
                } else {
                    count += mid - i;
                    other[out++] = q[j++];
                }
            }
            while (i < mid) other[out++] = q[i++];
            while (j < hi) other[out++] = q[j++];
        }
        double* swap = q;
        q = other;
        other = swap;
    }
    return count;
}

double kth_pace(int n, int k, const int* d, const int* t) {
    double* q = (double*)malloc(sizeof(double) * (n + 1));
    double* other = (double*)malloc(sizeof(double) * (n + 1));
    double lo = 0, hi = 1001;
    for (int step = 0; step < 32; step++) {
        double mid = (lo + hi) / 2;
        q[0] = 0;
        for (int i = 0; i < n; i++) q[i + 1] = q[i] + (t[i] - mid * d[i]);
        if (count_pairs(q, other, n + 1) >= k) hi = mid;
        else lo = mid;
    }
    free(q);
    free(other);
    return hi;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* d = (int*)malloc(sizeof(int) * n);
    int* t = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d %d", &d[i], &t[i]);
    printf("%.6f\n", kth_pace(n, k, d, t));
    free(d);
    free(t);
    return 0;
}
