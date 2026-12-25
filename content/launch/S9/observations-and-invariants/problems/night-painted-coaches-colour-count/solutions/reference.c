#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long upto(long long m, int want) {
    long long total = m / 3;
    for (long long q = m - m % 3; q < m; q++) {
        long long p = q, digits = 0;
        while (p) {
            digits += p % 3;
            p /= 3;
        }
        total += digits % 3 == want;
    }
    return total;
}
/* c is 'R', 'G' or 'B'. Return how many of coaches L..R have colour c. */
long long coach_count(long long L, long long R, char c) {
    int want = c == 'R' ? 0 : c == 'G' ? 1 : 2;
    return upto(R, want) - upto(L - 1, want);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long L, R;
        char c;
        scanf("%lld %lld %c", &L, &R, &c);
        printf("%lld\n", coach_count(L, R, c));
    }
    return 0;
}
