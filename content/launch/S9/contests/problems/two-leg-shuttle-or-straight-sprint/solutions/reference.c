#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return "TWO", "ONE" or "SAME". */
const char* longer_path(long long a, long long b, long long c) {
    long long k = c - a - b;
    if (k < 0) return "TWO";
    unsigned long long left = 4ULL * a * b;
    unsigned long long right = (unsigned long long)k * k;
    if (left > right) return "TWO";
    if (left < right) return "ONE";
    return "SAME";
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long a, b, c;
        scanf("%lld %lld %lld", &a, &b, &c);
        printf("%s\n", longer_path(a, b, c));
    }
    return 0;
}
