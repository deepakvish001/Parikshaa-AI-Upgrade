#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the mark after n seconds. */
long long trolley_mark(long long x, long long n) {
    long long v = x + (x % 2 == 0 ? 4 : -4) * (n / 4);
    for (long long i = n - n % 4 + 1; i <= n; i++) v = v % 2 == 0 ? v + i * i : v - i * i;
    return v;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long x, n;
        scanf("%lld %lld", &x, &n);
        printf("%lld\n", trolley_mark(x, n));
    }
    return 0;
}
