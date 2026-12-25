#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the winning first take, or 0 if there is none. */
long long best_take(long long n, long long k) {
    return (n - 1) % (k + 1);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k;
        if (scanf("%lld %lld", &n, &k) != 2) return 0;
        printf("%lld\n", best_take(n, k));
    }
    return 0;
}
