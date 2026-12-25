#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* sort_key;
static int by_sprint_down(const void* a, const void* b) { return sort_key[*(const int*)b] - sort_key[*(const int*)a]; }
/* x, y: sprint and jump points. Returns the expected number of calls modulo 998244353. */
int expected_calls(int n, const int* x, const int* y) {
    const long long MOD = 998244353;
    const int TOP = 1000000;
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    inv[1] = 1;
    for (int i = 2; i <= n; i++) inv[i] = (MOD - (MOD / i) * inv[MOD % i] % MOD) % MOD;
    int* tree = (int*)calloc(TOP + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i;
    sort_key = x;
    qsort(order, n, sizeof(int), by_sprint_down);
    long long total = 0;
    for (int start = 0, end = 0; start < n; start = end) {
        for (; end < n && x[order[end]] == x[order[start]]; end++)
            for (int at = TOP + 1 - y[order[end]]; at <= TOP; at += at & -at) tree[at]++;
        for (int j = start; j < end; j++) {
            int d = 0;
            for (int at = TOP + 1 - y[order[j]]; at > 0; at &= at - 1) d += tree[at];
            total += inv[d];
        }
    }
    free(inv);
    free(tree);
    free(order);
    return total % MOD;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%d\n", expected_calls(n, x, y));
    free(x);
    free(y);
    return 0;
}
