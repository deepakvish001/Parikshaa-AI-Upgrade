#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int byValue(const void* a, const void* b) {
    int p = *(const int*)a, q = *(const int*)b;
    return p < q ? -1 : p > q ? 1 : 0;
}

static void lengths(int size, int* starts, int* ends, int m, long long* length) {
    qsort(starts, m, sizeof(int), byValue);
    qsort(ends, m, sizeof(int), byValue);
    int cover = 0, last = 0;
    for (int a = 0, b = 0; b < m; ) {
        int opens = a < m && starts[a] < ends[b];
        int at = opens ? starts[a++] : ends[b++];
        length[cover] += at - last;
        cover += opens ? 1 : -1;
        last = at;
    }
    length[0] += size - last;
}
/* t[i], a[i], b[i] describe band i. Return the area with at least k coats. */
long long coat_area(int W, int H, int k, int n, const int* t, const int* a, const int* b) {
    int* starts[2];
    int* ends[2];
    int m[2] = {0, 0};
    for (int s = 0; s < 2; s++) {
        starts[s] = (int*)malloc(n * sizeof(int));
        ends[s] = (int*)malloc(n * sizeof(int));
    }
    for (int i = 0; i < n; i++) {
        int s = t[i] - 1;
        starts[s][m[s]] = a[i];
        ends[s][m[s]++] = b[i];
    }
    long long* across = (long long*)calloc(m[0] + 1, sizeof(long long));
    long long* down = (long long*)calloc(m[1] + 1, sizeof(long long));
    long long* atLeast = (long long*)calloc(m[1] + 2, sizeof(long long));
    lengths(W, starts[0], ends[0], m[0], across);
    lengths(H, starts[1], ends[1], m[1], down);
    for (int j = m[1]; j >= 0; j--) atLeast[j] = atLeast[j + 1] + down[j];
    long long area = 0;
    for (int i = 0; i <= m[0]; i++) {
        int need = k - i > 0 ? k - i : 0;
        if (need <= m[1]) area += across[i] * atLeast[need];
    }
    for (int s = 0; s < 2; s++) {
        free(starts[s]);
        free(ends[s]);
    }
    free(across);
    free(down);
    free(atLeast);
    return area;
}

int main(void) {
    int W, H, k, n;
    if (scanf("%d %d %d %d", &W, &H, &k, &n) != 4) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &a[i], &b[i]);
    printf("%lld\n", coat_area(W, H, k, n, t, a, b));
    free(t);
    free(a);
    free(b);
    return 0;
}
