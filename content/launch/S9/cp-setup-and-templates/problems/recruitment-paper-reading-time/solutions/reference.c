#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] minutes to solve question i, p[i] its marks. Return the most marks. */
long long best_marks(int T, int r, int n, const int* a, const int* p) {
    static long long table[2001];
    memset(table, 0, (T + 1) * sizeof(long long));
    long long best = 0;
    for (int k = 1; k <= n; k++) {
        int need = a[k - 1];
        for (int c = T; c >= need; c--)
            if (table[c - need] + p[k - 1] > table[c]) table[c] = table[c - need] + p[k - 1];
        long long room = T - (long long)r * k;
        if (room >= 0 && table[room] > best) best = table[room];
    }
    return best;
}

int main(void) {
    static int a[1000], p[1000];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, T, r;
        if (scanf("%d %d %d", &n, &T, &r) != 3) return 0;
        for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &p[i]);
        printf("%lld\n", best_marks(T, r, n, a, p));
    }
    return 0;
}
