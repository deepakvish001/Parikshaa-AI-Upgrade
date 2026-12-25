#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int byValue(const void* a, const void* b) {
    int p = *(const int*)a, q = *(const int*)b;
    return p < q ? -1 : p > q ? 1 : 0;
}

static int lower(const int* a, int size, int v) {
    int low = 0, high = size;
    while (low < high) {
        int mid = (low + high) / 2;
        if (a[mid] < v) low = mid + 1;
        else high = mid;
    }
    return low;
}

static int readAt(int i, int size, const int* points, const int* stamp, const int* value) {
    int newest = 0, result = points[i];
    for (int node = i + size; node > 0; node >>= 1) {
        if (stamp[node] > newest) {
            newest = stamp[node];
            result = value[node];
        }
    }
    return result;
}
/* door i is at p[i], shut from a[i] to b[i]. Write the arrival of start j into out[j]. */
void arrivals(int L, int n, const int* p, const int* a, const int* b, int q, const int* starts, int* out) {
    int* points = (int*)malloc((n + q) * sizeof(int));
    for (int i = 0; i < n; i++) points[i] = b[i] - p[i];
    for (int j = 0; j < q; j++) points[n + j] = starts[j];
    qsort(points, n + q, sizeof(int), byValue);
    int size = 0;
    for (int i = 0; i < n + q; i++)
        if (size == 0 || points[size - 1] != points[i]) points[size++] = points[i];
    int* stamp = (int*)calloc(2 * size, sizeof(int));
    int* value = (int*)calloc(2 * size, sizeof(int));
    int step = 0;
    for (int i = n - 1; i >= 0; i--) {
        int low = lower(points, size, a[i] - p[i]), high = lower(points, size, b[i] - p[i]);
        int target = readAt(high, size, points, stamp, value);
        step++;
        for (int l = low + size, r = high + size; l < r; l >>= 1, r >>= 1) {
            if (l & 1) { stamp[l] = step; value[l++] = target; }
            if (r & 1) { stamp[--r] = step; value[r] = target; }
        }
    }
    for (int j = 0; j < q; j++) out[j] = readAt(lower(points, size, starts[j]), size, points, stamp, value) + L;
    free(points);
    free(stamp);
    free(value);
}

int main(void) {
    int L, n, q;
    if (scanf("%d %d %d", &L, &n, &q) != 3) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    int* starts = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &p[i], &a[i], &b[i]);
    for (int j = 0; j < q; j++) scanf("%d", &starts[j]);
    arrivals(L, n, p, a, b, q, starts, out);
    for (int j = 0; j < q; j++) printf(j ? " %d" : "%d", out[j]);
    printf("\n");
    free(p);
    free(a);
    free(b);
    free(starts);
    free(out);
    return 0;
}
