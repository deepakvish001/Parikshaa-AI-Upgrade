#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[0..n-1] are the laddoo counts. Return the fewest moves. */
long long min_moves(int n, const int* a) {
    int top = 1;
    for (int i = 0; i < n; i++) {
        if (a[i] > top) top = a[i];
    }
    int* spf = (int*)calloc(top + 1, sizeof(int));
    for (int p = 2; p <= top; p++) {
        if (spf[p]) continue;
        for (int m = p; m <= top; m += p) {
            if (!spf[m]) spf[m] = p;
        }
    }
    int** how_many = (int**)calloc(top + 1, sizeof(int*));
    for (int i = 0; i < n; i++) {
        int x = a[i];
        while (x > 1) {
            int p = spf[x], e = 0;
            while (x % p == 0) x /= p, e++;
            if (!how_many[p]) how_many[p] = (int*)calloc(21, sizeof(int));
            how_many[p][e]++;
        }
    }
    long long moves = 0;
    for (int p = 2; p <= top; p++) {
        int* row = how_many[p];
        if (!row) continue;
        int used = 0;
        for (int e = 1; e <= 20; e++) used += row[e];
        row[0] = n - used;
        int middle = 0, seen = row[0];
        while (seen <= n / 2) seen += row[++middle];
        for (int e = 0; e <= 20; e++) moves += (long long)row[e] * abs(e - middle);
        free(row);
    }
    free(how_many);
    free(spf);
    return moves;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", min_moves(n, a));
    free(a);
    return 0;
}
