#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a: the starting codes. Write the codes after t seconds back into a. */
void after_seconds(int n, long long t, int* a) {
    int size = 2 * n + 2;
    int* ring = (int*)calloc(size, sizeof(int));
    int* after = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < n; i++) ring[i + 1] = ring[size - 1 - i] = a[i];
    int jump = 1;
    while (t > 0) {
        if (t & 1) {
            for (int i = 0; i < size; i++) after[i] = ring[(i - jump + size) % size] ^ ring[(i + jump) % size];
            int* swap = ring;
            ring = after;
            after = swap;
        }
        t >>= 1;
        jump = jump * 2 % size;
    }
    for (int i = 0; i < n; i++) a[i] = ring[i + 1];
    free(ring);
    free(after);
}

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    after_seconds(n, t, a);
    for (int i = 0; i < n; i++) printf("%d%c", a[i], i + 1 < n ? ' ' : '\n');
    free(a);
    return 0;
}
