#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_int(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static int squeeze(int* v, int n) {
    qsort(v, n, sizeof(int), cmp_int);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || v[m - 1] != v[i]) v[m++] = v[i];
    return m;
}

static int place(const int* v, int m, int x) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (v[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
/* mats[i] = {x1, y1, x2, y2}. Return the thickness and write the area. */
int thickest(int n, int (*mats)[4], long long* area_out) {
    int* xs = (int*)malloc(2 * n * sizeof(int));
    int* ys = (int*)malloc(2 * n * sizeof(int));
    for (int k = 0; k < n; k++) {
        xs[2 * k] = mats[k][0], xs[2 * k + 1] = mats[k][2];
        ys[2 * k] = mats[k][1], ys[2 * k + 1] = mats[k][3];
    }
    int w = squeeze(xs, 2 * n), h = squeeze(ys, 2 * n);
    int* diff = (int*)calloc((size_t)w * h, sizeof(int));
    for (int k = 0; k < n; k++) {
        int a = place(xs, w, mats[k][0]), b = place(xs, w, mats[k][2]);
        int c = place(ys, h, mats[k][1]), d = place(ys, h, mats[k][3]);
        diff[c * w + a]++;
        diff[c * w + b]--;
        diff[d * w + a]--;
        diff[d * w + b]++;
    }
    int* row = (int*)calloc(w, sizeof(int));
    int best = 0;
    long long area = 0;
    for (int j = 0; j + 1 < h; j++) {
        int run = 0;
        for (int i = 0; i < w; i++) row[i] += run += diff[j * w + i];
        for (int i = 0; i + 1 < w; i++) {
            if (row[i] < best) continue;
            long long size = 1LL * (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j]);
            if (row[i] > best) {
                best = row[i];
                area = size;
            } else {
                area += size;
            }
        }
    }
    free(xs);
    free(ys);
    free(diff);
    free(row);
    *area_out = area;
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int (*mats)[4] = malloc(n * sizeof(*mats));
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &mats[i][0], &mats[i][1], &mats[i][2], &mats[i][3]);
    long long area;
    int thick = thickest(n, mats, &area);
    printf("%d %lld\n", thick, area);
    return 0;
}
