#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
/* Writes the final balances into final_balance and returns the number of picks. */
long long settle(int n, const int* balance, long long* final_balance) {
    int size = n + 1;
    long long* total = (long long*)malloc(size * sizeof(long long));
    long long* order = (long long*)malloc(size * sizeof(long long));
    int* tree = (int*)calloc(size + 1, sizeof(int));
    total[0] = 0;
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + balance[i];
    memcpy(order, total, size * sizeof(long long));
    qsort(order, size, sizeof(long long), by_value);
    long long picks = 0;
    for (int seen = 0; seen < size; seen++) {
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (order[mid] <= total[seen]) low = mid + 1;
            else high = mid;
        }
        int below = 0;
        for (int i = low; i > 0; i &= i - 1) below += tree[i];
        picks += seen - below;
        for (int i = low; i <= size; i += i & -i) tree[i]++;
    }
    for (int i = 0; i < n; i++) final_balance[i] = order[i + 1] - order[i];
    free(total);
    free(order);
    free(tree);
    return picks;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* balance = (int*)malloc(n * sizeof(int));
    long long* out = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &balance[i]);
    printf("%lld", settle(n, balance, out));
    for (int i = 0; i < n; i++) printf(" %lld", out[i]);
    printf("\n");
    free(balance);
    free(out);
    return 0;
}
