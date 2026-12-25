#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* n wrestlers, k losses put one out, m bouts. Return the champion's losses or -1. */
long long champion_losses(long long n, long long k, long long m) {
    long long lost = m - (n - 1) * k;
    if (lost >= 0 && lost < k) return lost;
    return -1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k, m;
        if (scanf("%lld %lld %lld", &n, &k, &m) != 3) return 0;
        printf("%lld\n", champion_losses(n, k, m));
    }
    return 0;
}
