#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[0] is shelf 1. Returns the shelf or -1, and writes the count. */
int winning_shift(int n, int d, const int* a, int* count) {
    int total = 0;
    for (int i = d; i < n; i++)
        if ((i / d) % 2 == 1) total ^= a[i];
    *count = -1;
    if (total == 0) return -1;
    for (int i = d; i < n; i++) {
        long long c;
        if ((i / d) % 2 == 1) c = (long long) a[i] - (a[i] ^ total);
        else c = (long long) (a[i - d] ^ total) - a[i - d];
        if (c > 0 && c <= a[i]) {
            *count = (int) c;
            return i + 1;
        }
    }
    return -1;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int count;
    int shelf = winning_shift(n, d, a, &count);
    if (shelf < 0) printf("-1\n");
    else printf("%d %d\n", shelf, count);
    return 0;
}
