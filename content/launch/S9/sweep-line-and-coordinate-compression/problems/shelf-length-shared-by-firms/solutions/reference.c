#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int f, l, r; } Parcel;

static int byFirm(const void* a, const void* b) {
    const Parcel* p = (const Parcel*)a;
    const Parcel* q = (const Parcel*)b;
    if (p->f != q->f) return p->f < q->f ? -1 : 1;
    return p->l < q->l ? -1 : p->l > q->l ? 1 : 0;
}

static int byValue(const void* a, const void* b) {
    int p = *(const int*)a, q = *(const int*)b;
    return p < q ? -1 : p > q ? 1 : 0;
}
/* f[i], l[i], r[i] describe parcel i. Return the length under at least k different firms. */
int shared_length(int n, const int* f, const int* l, const int* r, int k) {
    Parcel* p = (Parcel*)malloc(n * sizeof(Parcel));
    int* starts = (int*)malloc(n * sizeof(int));
    int* ends = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) { p[i].f = f[i]; p[i].l = l[i]; p[i].r = r[i]; }
    qsort(p, n, sizeof(Parcel), byFirm);
    int pieces = 0, firm = 0, start = 0, end = 0;
    for (int i = 0; i <= n; i++) {
        int g = i < n ? p[i].f : 0, a = i < n ? p[i].l : 0, b = i < n ? p[i].r : 0;
        if (g != firm || a > end) {
            if (firm) { starts[pieces] = start; ends[pieces++] = end; }
            firm = g; start = a; end = b;
        } else if (b > end) {
            end = b;
        }
    }
    qsort(starts, pieces, sizeof(int), byValue);
    qsort(ends, pieces, sizeof(int), byValue);
    int present = 0, last = 0, total = 0;
    for (int a = 0, b = 0; b < pieces; ) {
        int opens = a < pieces && starts[a] < ends[b];
        int at = opens ? starts[a++] : ends[b++];
        if (present >= k) total += at - last;
        present += opens ? 1 : -1;
        last = at;
    }
    free(p);
    free(starts);
    free(ends);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* f = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &f[i], &l[i], &r[i]);
    printf("%d\n", shared_length(n, f, l, r, k));
    free(f);
    free(l);
    free(r);
    return 0;
}
