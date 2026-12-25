#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

/* a[i] is the height of shelf i+1. Writes the shelf of asks[j] into answer[j]. */
void shelf_of(int n, const int* a, int q, const long long* asks, int* answer) {
    long long* keys = (long long*)malloc(n * sizeof(long long));
    long long* need = (long long*)calloc(n, sizeof(long long));
    long long* jobs = (long long*)malloc(q * sizeof(long long));
    int* order = (int*)malloc(n * sizeof(int));
    int* turn = (int*)malloc(q * sizeof(int));
    int* tree = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) keys[i] = ((long long)a[i] << 20) | i;
    qsort(keys, n, sizeof(long long), by_value);
    for (int i = 0; i < n; i++) order[i] = (int)(keys[i] & ((1 << 20) - 1));
    for (int m = 1; m < n; m++) need[m] = need[m - 1] + (long long)m * (a[order[m]] - a[order[m - 1]]);
    for (int j = 0; j < q; j++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (need[mid] < asks[j]) lo = mid + 1;
            else hi = mid;
        }
        turn[j] = (int)((asks[j] - need[lo - 1] - 1) % lo);
        jobs[j] = ((long long)lo << 20) | j;
    }
    qsort(jobs, q, sizeof(long long), by_value);
    int top = 1, added = 0;
    while (top * 2 <= n) top *= 2;
    for (int k = 0; k < q; k++) {
        int m = (int)(jobs[k] >> 20), j = (int)(jobs[k] & ((1 << 20) - 1));
        for (; added < m; added++)
            for (int at = order[added] + 1; at <= n; at += at & -at) tree[at]++;
        int at = 0, left = turn[j] + 1;
        for (int step = top; step; step >>= 1)
            if (at + step <= n && tree[at + step] < left) {
                at += step;
                left -= tree[at];
            }
        answer[j] = at + 1;
    }
    free(keys);
    free(need);
    free(jobs);
    free(order);
    free(turn);
    free(tree);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long* asks = (long long*)malloc(q * sizeof(long long));
    for (int j = 0; j < q; j++) scanf("%lld", &asks[j]);
    int* answer = (int*)malloc(q * sizeof(int));
    shelf_of(n, a, q, asks, answer);
    for (int j = 0; j < q; j++) printf("%d%c", answer[j], j + 1 < q ? ' ' : '\n');
    free(a);
    free(asks);
    free(answer);
    return 0;
}
