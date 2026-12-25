#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long walk_gates(int* a, int lo, int hi, int gate) {
    if (hi - lo < 2 || gate == 30) return 0;
    int mid = lo;
    for (int i = lo; i < hi; i++) {
        if (!((a[i] >> gate) & 1)) {
            int t = a[i];
            a[i] = a[mid];
            a[mid++] = t;
        }
    }
    long long here = (long long)(mid - lo) * (hi - mid) * (1LL << gate);
    return here + walk_gates(a, lo, mid, gate + 1) + walk_gates(a, mid, hi, gate + 1);
}

long long split_score(int n, int* codes) {
    return walk_gates(codes, 0, n, 0);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* codes = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &codes[i]);
    printf("%lld\n", split_score(n, codes));
    free(codes);
    return 0;
}
