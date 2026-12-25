#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void simplest(long long a, long long b, long long c, long long d, int low_in, int high_in, long long* x, long long* y) {
    long long t = a / b + (low_in && a % b == 0 ? 0 : 1);
    if (t * d < c || (high_in && t * d == c)) {
        *x = t;
        *y = 1;
        return;
    }
    long long whole = t - 1, u, v;
    simplest(d, c - whole * d, b, a - whole * b, high_in, low_in, &u, &v);
    *x = whole * u + v;
    *y = u;
}
/* Write the fewest throws to n and the successes to m. */
void fewest_trials(int k, long long p, long long* n, long long* m) {
    if (p == 0) {
        *n = 1;
        *m = 0;
        return;
    }
    long long whole = 2;
    for (int i = 0; i < k; i++) whole *= 10;
    simplest(2 * p - 1, whole, 2 * p + 1, whole, 1, 0, m, n);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int k;
        long long p, n, m;
        scanf("%d %lld", &k, &p);
        fewest_trials(k, p, &n, &m);
        printf("%lld %lld\n", n, m);
    }
    return 0;
}
