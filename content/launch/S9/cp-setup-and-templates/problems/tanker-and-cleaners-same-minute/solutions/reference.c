#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the first minute at which both arrive, or -1. */
long long first_together(long long s1, long long p1, long long s2, long long p2) {
    long long start = s1 > s2 ? s1 : s2;
    long long minute = s1 + (start - s1 + p1 - 1) / p1 * p1;
    for (int i = 0; i < p2; i++) {
        if ((minute - s2) % p2 == 0) return minute;
        minute += p1;
    }
    return -1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long s1, p1, s2, p2;
        if (scanf("%lld %lld %lld %lld", &s1, &p1, &s2, &p2) != 4) return 0;
        printf("%lld\n", first_together(s1, p1, s2, p2));
    }
    return 0;
}
