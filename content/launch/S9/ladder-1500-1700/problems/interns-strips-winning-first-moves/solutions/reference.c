#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int winning_moves(int n, const int* a, int k) {
    int total = 0;
    for (int i = 0; i < n; i++) total ^= a[i] % (k + 1);
    if (total == 0) return 0;
    int ways = 0;
    for (int i = 0; i < n; i++) {
        int now = a[i] % (k + 1);
        int want = now ^ total;
        if (want < now || (want <= k && a[i] > k)) ways++;
    }
    return ways;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", winning_moves(n, a, k));
    free(a);
    return 0;
}
