#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of blocks on which the first player wins. */
long long count_wins(int n, const int* a) {
    int par[2] = {0, 0};
    long long seen[2][2] = {{1, 0}, {1, 0}};
    long long wins = 0;
    for (int r = 1; r <= n; r++) {
        par[r % 2] ^= a[r - 1] % 2;
        int other = 1 - r % 2;
        wins += seen[other][par[other] ^ 1];
        seen[0][par[0]]++;
        seen[1][par[1]]++;
    }
    return wins;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_wins(n, a));
    free(a);
    return 0;
}
