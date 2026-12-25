#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long max_swaps(long long p, long long q, long long a, long long b) {
    long long u = a - p, v = b - p;
    long long odd = v < u + 1 ? v : u + 1;
    if (odd % 2 == 0) odd--;
    long long even = u < v + 1 ? u : v + 1;
    if (even % 2 != 0) even--;
    long long best = odd > even ? odd : even;
    return best > 0 ? best : 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long p, q, a, b;
        if (scanf("%lld %lld %lld %lld", &p, &q, &a, &b) != 4) return 0;
        printf("%lld\n", max_swaps(p, q, a, b));
    }
    return 0;
}
