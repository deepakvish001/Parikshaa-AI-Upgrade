#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of walks until the queues never decrease from left to right. */
long long count_walks(int n, const int* a) {
    long long* totals = (long long*)calloc(n, sizeof(long long));
    long long* sizes = (long long*)calloc(n, sizeof(long long));
    int top = 0;
    for (int i = 0; i < n; i++) {
        long long total = a[i], size = 1;
        while (top > 0 && (totals[top - 1] + sizes[top - 1] - 1) / sizes[top - 1] > total / size) {
            top--;
            total += totals[top];
            size += sizes[top];
        }
        totals[top] = total;
        sizes[top++] = size;
    }
    long long walks = 0, pos = 0;
    for (int k = 0; k < top; k++) {
        long long size = sizes[k], q = totals[k] / size, extra = totals[k] % size;
        walks += q * (size * (2 * pos + size + 1) / 2);
        walks += extra * (2 * (pos + size) - extra + 1) / 2;
        pos += size;
    }
    for (int i = 0; i < n; i++) walks -= (long long)(i + 1) * a[i];
    free(totals);
    free(sizes);
    return walks;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_walks(n, a));
    free(a);
    return 0;
}
