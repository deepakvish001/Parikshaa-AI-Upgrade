#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

long long total_laps(int n, int L, const int* d) {
    int* s = (int*)malloc(sizeof(int) * n);
    int* order = (int*)malloc(sizeof(int) * n);
    int* tree = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        s[i] = d[i];
        order[i] = d[i] % L;
    }
    qsort(s, n, sizeof(int), by_value);
    qsort(order, n, sizeof(int), by_value);
    int size = 0;
    for (int i = 0; i < n; i++) {
        if (size == 0 || order[size - 1] != order[i]) order[size++] = order[i];
    }
    long long total = 0, laps_before = 0;
    for (int seen = 0; seen < n; seen++) {
        long long laps = s[seen] / L;
        int rest = s[seen] % L;
        int lo = 0, hi = size - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (order[mid] < rest) lo = mid + 1;
            else hi = mid;
        }
        int k = lo + 1, at_most = 0;
        for (int i = k; i > 0; i &= i - 1) at_most += tree[i];
        total += seen * laps - laps_before - (seen - at_most);
        laps_before += laps;
        for (int i = k; i <= size; i += i & -i) tree[i]++;
    }
    free(s);
    free(order);
    free(tree);
    return total;
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    int* d = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    printf("%lld\n", total_laps(n, L, d));
    free(d);
    return 0;
}
