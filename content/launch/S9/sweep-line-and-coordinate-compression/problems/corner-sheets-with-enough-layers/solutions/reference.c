#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long x, y; } Sheet;

static int byFarX(const void* a, const void* b) {
    long long p = ((const Sheet*)a)->x, q = ((const Sheet*)b)->x;
    return p < q ? 1 : p > q ? -1 : 0;
}
/* x[i], y[i] is the far corner of sheet i. Return the area under at least k sheets. */
long long sheet_area(int n, const long long* x, const long long* y, int k) {
    Sheet* s = (Sheet*)malloc(n * sizeof(Sheet));
    long long* heap = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i < n; i++) { s[i].x = x[i]; s[i].y = y[i]; }
    qsort(s, n, sizeof(Sheet), byFarX);
    int size = 0;
    long long area = 0;
    for (int i = 0; i < n; i++) {
        long long v = s[i].y;
        if (size < k) {
            int at = size++;
            while (at > 0 && heap[(at - 1) / 2] > v) { heap[at] = heap[(at - 1) / 2]; at = (at - 1) / 2; }
            heap[at] = v;
        } else if (v > heap[0]) {
            int at = 0;
            while (2 * at + 1 < size) {
                int child = 2 * at + 1;
                if (child + 1 < size && heap[child + 1] < heap[child]) child++;
                if (heap[child] >= v) break;
                heap[at] = heap[child];
                at = child;
            }
            heap[at] = v;
        }
        long long left = i + 1 < n ? s[i + 1].x : 0;
        if (size == k) area += (s[i].x - left) * heap[0];
    }
    free(s);
    free(heap);
    return area;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%lld\n", sheet_area(n, x, y, k));
    free(x);
    free(y);
    return 0;
}
