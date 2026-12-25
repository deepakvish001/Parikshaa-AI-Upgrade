#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* out[0] = place after t seconds, out[1] = seconds stood still. */
void drill_spot(int n, int p, long long t, long long* out) {
    long long start = p % 2 == 1 ? p - 1 : 2LL * n - p;
    long long end = start + t;
    long long step = end % (2LL * n);
    out[0] = step < n ? step + 1 : 2LL * n - step;
    out[1] = end / n - start / n;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    while (q--) {
        int p;
        long long t, out[2];
        if (scanf("%d %lld", &p, &t) != 2) return 0;
        drill_spot(n, p, t, out);
        printf("%lld %lld\n", out[0], out[1]);
    }
    return 0;
}
