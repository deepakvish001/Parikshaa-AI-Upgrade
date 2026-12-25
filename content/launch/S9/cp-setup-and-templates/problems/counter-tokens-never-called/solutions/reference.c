#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Returns how many tokens were never called; *smallest is the smallest of them or -1. */
int never_called(int n, int m, int* calls, int* smallest) {
    qsort(calls, m, sizeof(int), by_value);
    int distinct = 0, first = 1;
    for (int i = 0; i < m; i++) {
        int x = calls[i];
        if (x < 1 || x > n || (i > 0 && calls[i - 1] == x)) continue;
        distinct++;
        if (x == first) first++;
    }
    *smallest = first <= n ? first : -1;
    return n - distinct;
}

int main(void) {
    static int calls[100000];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m, first;
        if (scanf("%d %d", &n, &m) != 2) return 0;
        for (int i = 0; i < m; i++) scanf("%d", &calls[i]);
        int missing = never_called(n, m, calls, &first);
        printf("%d %d\n", missing, first);
    }
    return 0;
}
