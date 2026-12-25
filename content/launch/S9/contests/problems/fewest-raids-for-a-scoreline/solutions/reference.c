#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long min_raids(long long x, long long y, long long k) {
    long long a = (x + k - 1) / k;
    long long b = (y + k - 1) / k;
    long long best = 2 * a - 1 > 2 * b ? 2 * a - 1 : 2 * b;
    return best > 0 ? best : 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long x, y, k;
        if (scanf("%lld %lld %lld", &x, &y, &k) != 3) return 0;
        printf("%lld\n", min_raids(x, y, k));
    }
    return 0;
}
