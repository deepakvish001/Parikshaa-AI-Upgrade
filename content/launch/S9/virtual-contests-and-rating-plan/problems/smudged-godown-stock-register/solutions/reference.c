#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* seen[i] is the entry after scan i+1, or -1. Return the largest sum, or -1. */
long long total_stock(int n, const int* seen) {
    int* top = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        int ceiling = top[i - 1] + 1;
        if (seen[i - 1] != -1 && seen[i - 1] < ceiling) ceiling = seen[i - 1];
        top[i] = ceiling;
    }
    for (int i = n - 1; i > 0; i--)
        if (top[i + 1] + 1 < top[i]) top[i] = top[i + 1] + 1;
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        if (abs(top[i] - top[i - 1]) != 1 || (seen[i - 1] != -1 && seen[i - 1] != top[i])) {
            total = -1;
            break;
        }
        total += top[i];
    }
    free(top);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* seen = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &seen[i]);
    printf("%lld\n", total_stock(n, seen));
    free(seen);
    return 0;
}
