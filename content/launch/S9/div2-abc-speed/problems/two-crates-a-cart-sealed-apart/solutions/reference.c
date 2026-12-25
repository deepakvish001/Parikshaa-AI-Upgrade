#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Return the smallest number of carts. */
int fewest_carts(int W, int n, const int* w, const int* sealed) {
    int* p = (int*)malloc(n * sizeof(int));
    int* q = (int*)malloc(n * sizeof(int));
    int np = 0, nq = 0;
    for (int i = 0; i < n; i++) {
        if (sealed[i]) q[nq++] = w[i];
        else p[np++] = w[i];
    }
    qsort(p, np, sizeof(int), by_value);
    qsort(q, nq, sizeof(int), by_value);
    int pl = 0, ql = 0, carts = 0;
    while (pl < np || ql < nq) {
        carts++;
        if (ql < nq && (pl >= np || q[nq - 1] >= p[np - 1])) {
            int x = q[--nq];
            if (pl < np && x + (long long)p[pl] <= W) pl++;
        } else {
            int x = p[--np];
            if (ql < nq && x + (long long)q[ql] <= W) ql++;
            else if (pl < np && x + (long long)p[pl] <= W) pl++;
        }
    }
    free(p);
    free(q);
    return carts;
}

int main(void) {
    int n, W;
    if (scanf("%d %d", &n, &W) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* sealed = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n; i++) scanf("%d", &sealed[i]);
    printf("%d\n", fewest_carts(W, n, w, sealed));
    free(w);
    free(sealed);
    return 0;
}
