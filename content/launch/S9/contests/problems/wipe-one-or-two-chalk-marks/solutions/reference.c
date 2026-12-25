#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long winning_moves(int n, const int* a) {
    int total = 0;
    for (int i = 0; i < n; i++) total ^= __builtin_popcount(a[i]) % 3;
    if (total == 0) return 0;
    long long ways = 0;
    for (int i = 0; i < n; i++) {
        int p = __builtin_popcount(a[i]);
        int want = (p % 3) ^ total;
        if (p >= 1 && (p - 1) % 3 == want) ways += p;
        else if (p >= 2 && (p - 2) % 3 == want) ways += p * (p - 1) / 2;
    }
    return ways;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", winning_moves(n, a));
    free(a);
    return 0;
}
