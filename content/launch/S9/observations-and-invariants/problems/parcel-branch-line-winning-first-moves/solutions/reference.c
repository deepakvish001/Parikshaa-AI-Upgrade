#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[v] is the next station of v (v = 2..n), a[v] its parcels; index 0 is unused. Return the count. */
int winning_moves(int n, const int* p, const int* a) {
    char* odd = (char*)calloc(n + 1, 1);
    int mix = 0;
    for (int v = 2; v <= n; v++) {
        odd[v] = 1 - odd[p[v]];
        if (odd[v]) mix ^= a[v];
    }
    int moves = 0;
    for (int v = 2; v <= n; v++) {
        long long send;
        if (odd[v]) send = (long long)a[v] - (a[v] ^ mix);
        else send = (long long)(a[p[v]] ^ mix) - a[p[v]];
        if (send >= 1 && send <= a[v]) moves++;
    }
    free(odd);
    return moves;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* a = (int*)calloc(n + 1, sizeof(int));
    for (int v = 2; v <= n; v++) scanf("%d", &p[v]);
    for (int v = 1; v <= n; v++) scanf("%d", &a[v]);
    printf("%d\n", winning_moves(n, p, a));
    free(p), free(a);
    return 0;
}
