#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_strength(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x < y) - (x > y);
}

/* Returns the number of linked pairs. */
long long count_links(int n, const int* c, const int* s) {
    long long* order = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) order[i] = ((long long)s[i] << 20) | c[i];
    qsort(order, n, sizeof(long long), by_strength);
    int* below = (int*)calloc(1 << 21, sizeof(int));
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int code = (int)(order[i] & 1048575), limit = (int)(order[i] >> 20), node = 1;
        for (int bit = 19; bit >= 0; bit--) {
            int mine = code >> bit & 1;
            if (limit >> bit & 1) {
                total += below[2 * node + mine];
                node = 2 * node + (mine ^ 1);
            } else {
                node = 2 * node + mine;
            }
        }
        total += below[node];
        for (node = (1 << 20) | code; node; node >>= 1) below[node]++;
    }
    free(order);
    free(below);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    int* s = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%lld\n", count_links(n, c, s));
    free(c);
    free(s);
    return 0;
}
