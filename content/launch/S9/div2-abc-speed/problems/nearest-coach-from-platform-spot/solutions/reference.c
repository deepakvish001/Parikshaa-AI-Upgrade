#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Coach i covers [s + (i - 1) * (L + g), that + L]. Returns the coach and writes the distance. */
long long nearest_coach(long long n, long long L, long long g, long long s, long long x, long long* away) {
    if (x <= s) {
        *away = s - x;
        return 1;
    }
    long long block = L + g;
    long long full = (x - s) / block;
    if (full >= n - 1) {
        long long past = x - (s + (n - 1) * block + L);
        *away = past > 0 ? past : 0;
        return n;
    }
    long long offset = (x - s) % block;
    if (offset <= L) {
        *away = 0;
        return full + 1;
    }
    if (offset - L <= block - offset) {
        *away = offset - L;
        return full + 1;
    }
    *away = block - offset;
    return full + 2;
}

int main(void) {
    long long n, L, g, s, x, away;
    if (scanf("%lld %lld %lld %lld %lld", &n, &L, &g, &s, &x) != 5) return 0;
    long long coach = nearest_coach(n, L, g, s, x, &away);
    printf("%lld %lld\n", coach, away);
    return 0;
}
