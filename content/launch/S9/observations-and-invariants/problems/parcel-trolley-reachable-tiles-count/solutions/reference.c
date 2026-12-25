#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* steps a and b, the shed is 0..W by 0..H. Returns the number of reachable tiles in it. */
long long count_tiles(long long a, long long b, long long W, long long H) {
    long long g = a, rest = b;
    while (rest) {
        long long t = g % rest;
        g = rest;
        rest = t;
    }
    long long columns = W / g + 1;
    long long rows = H / g + 1;
    if ((a / g + b / g) % 2 == 1) return columns * rows;
    return (columns * rows + 1) / 2;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, W, H;
        scanf("%lld %lld %lld %lld", &a, &b, &W, &H);
        printf("%lld\n", count_tiles(a, b, W, H));
    }
    return 0;
}
