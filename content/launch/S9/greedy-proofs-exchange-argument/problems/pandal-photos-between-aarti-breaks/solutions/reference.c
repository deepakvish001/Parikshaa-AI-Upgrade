#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int x, y; } Span;
static int by_x(const void* p, const void* q) {
    int a = ((const Span*)p)->x, b = ((const Span*)q)->x;
    return (a > b) - (a < b);
}
static int by_y(const void* p, const void* q) {
    int a = ((const Span*)p)->y, b = ((const Span*)q)->y;
    return (a > b) - (a < b);
}
/* acts are [l[i], r[i]] (n of them), breaks are [a[j], b[j]] (m of them); all ends are included */
int fewest_photos(int n, const int* l, const int* r, int m, const int* a, const int* b) {
    Span* breaks = (Span*)malloc((m + 1) * sizeof(Span));
    Span* acts = (Span*)malloc(n * sizeof(Span));
    for (int j = 0; j < m; j++) breaks[j].x = a[j], breaks[j].y = b[j];
    qsort(breaks, m, sizeof(Span), by_x);
    int size = 0;
    for (int j = 0; j < m; j++) {
        if (size > 0 && breaks[j].x <= (long long)breaks[size - 1].y + 1) {
            if (breaks[j].y > breaks[size - 1].y) breaks[size - 1].y = breaks[j].y;
        } else breaks[size++] = breaks[j];
    }
    for (int i = 0; i < n; i++) acts[i].x = l[i], acts[i].y = r[i];
    qsort(acts, n, sizeof(Span), by_y);
    int photos = 0, last = 0;
    for (int k = 0; k < n; k++) {
        int begin = acts[k].x, t = acts[k].y;
        if (begin <= last) continue;
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (breaks[mid].x <= t) lo = mid + 1;
            else hi = mid;
        }
        if (lo > 0 && breaks[lo - 1].y >= t) t = breaks[lo - 1].x - 1;
        if (t < begin) { photos = -1; break; }
        photos++, last = t;
    }
    free(breaks);
    free(acts);
    return photos;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &a[j], &b[j]);
    printf("%d\n", fewest_photos(n, l, r, m, a, b));
    free(l); free(r); free(a); free(b);
    return 0;
}
