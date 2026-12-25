#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BIG 1000000000000000000LL

typedef struct { long long s, e; int wall; } Stretch;

static int byValue(const void* a, const void* b) {
    int p = *(const int*)a, q = *(const int*)b;
    return p < q ? -1 : p > q ? 1 : 0;
}

static long long windowsFromStarts(const Stretch* bad, int m, long long d) {
    long long best = 0;
    int j = 0;
    for (int i = 1; i < m; i++) {
        if (bad[i].wall) continue;
        long long end = bad[i].s + d;
        if (j < i) j = i;
        while (!bad[j].wall && bad[j].e <= end) j++;
        long long stop = bad[j].wall || bad[j].s > end ? bad[j].s : end;
        if (stop - bad[i - 1].e > best) best = stop - bad[i - 1].e;
    }
    return best;
}
/* l[i], r[i] is shift i. Return the longest service time with one spare of d minutes. */
long long longest_run(int n, const int* l, const int* r, int k, int d) {
    int* starts = (int*)malloc(n * sizeof(int));
    int* ends = (int*)malloc(n * sizeof(int));
    memcpy(starts, l, n * sizeof(int));
    memcpy(ends, r, n * sizeof(int));
    qsort(starts, n, sizeof(int), byValue);
    qsort(ends, n, sizeof(int), byValue);
    Stretch* bad = (Stretch*)malloc((2 * n + 2) * sizeof(Stretch));
    Stretch* mirror = (Stretch*)malloc((2 * n + 2) * sizeof(Stretch));
    int m = 0, cover = 0, a = 0, b = 0;
    long long last = -BIG;
    while (b < n) {
        int t = a < n && starts[a] < ends[b] ? starts[a] : ends[b];
        if (cover < k) {
            bad[m].s = last;
            bad[m].e = t;
            bad[m++].wall = cover < k - 1;
        }
        while (a < n && starts[a] == t) { cover++; a++; }
        while (b < n && ends[b] == t) { cover--; b++; }
        last = t;
    }
    bad[m].s = last;
    bad[m].e = BIG;
    bad[m++].wall = cover < k - 1;
    long long best = 0;
    for (int i = 1; i < m; i++)
        if (bad[i].s - bad[i - 1].e > best) best = bad[i].s - bad[i - 1].e;
    for (int i = 0; i < m; i++) {
        mirror[i].s = -bad[m - 1 - i].e;
        mirror[i].e = -bad[m - 1 - i].s;
        mirror[i].wall = bad[m - 1 - i].wall;
    }
    long long x = windowsFromStarts(bad, m, d);
    long long y = windowsFromStarts(mirror, m, d);
    if (x > best) best = x;
    if (y > best) best = y;
    free(starts);
    free(ends);
    free(bad);
    free(mirror);
    return best;
}

int main(void) {
    int n, k, d;
    if (scanf("%d %d %d", &n, &k, &d) != 3) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%lld\n", longest_run(n, l, r, k, d));
    free(l);
    free(r);
    return 0;
}
