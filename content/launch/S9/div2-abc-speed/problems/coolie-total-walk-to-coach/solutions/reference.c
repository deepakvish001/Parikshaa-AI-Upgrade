#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* n bags, at most k in one trip, coach d metres away. Returns the total metres. */
long long walked_metres(long long n, long long k, long long d) {
    long long trips = (n + k - 1) / k;
    return trips * d + (trips - 1) * d;
}

int main(void) {
    long long n, k, d;
    if (scanf("%lld %lld %lld", &n, &k, &d) != 3) return 0;
    printf("%lld\n", walked_metres(n, k, d));
    return 0;
}
